const nodemailer = require('nodemailer');

const recipient = 'contact@metalist.co.in';
const maxAttachmentBytes = 3 * 1024 * 1024;

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }
  if (!String(req.headers['content-type'] || '').startsWith('application/json')) {
    return res.status(415).json({ error: 'Expected JSON.' });
  }
  if (req.headers.origin) {
    try {
      if (new URL(req.headers.origin).host !== req.headers.host) {
        return res.status(403).json({ error: 'Invalid request origin.' });
      }
    } catch {
      return res.status(403).json({ error: 'Invalid request origin.' });
    }
  }
  let body = req.body;
  try { if (typeof body === 'string') body = JSON.parse(body); }
  catch { return res.status(400).json({ error: 'Invalid request.' }); }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return res.status(400).json({ error: 'Invalid request.' });
  }
  const { name, email, message, attachment, website } = body;
  if (website) return res.status(400).json({ error: 'Invalid request.' });
  if (typeof name !== 'string' || name.trim().length < 2 || name.length > 120 || /[\r\n]/.test(name) ||
      typeof email !== 'string' || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      typeof message !== 'string' || message.trim().length < 10 || message.length > 10000) {
    return res.status(400).json({ error: 'Please provide a valid name, email, and message (10–10,000 characters).' });
  }
  const attachments = [];
  if (attachment != null) {
    if (typeof attachment !== 'object' || typeof attachment.name !== 'string' ||
        attachment.name.length > 200 || !/\.(pdf|doc|docx)$/i.test(attachment.name) ||
        /[\/\\\r\n\x00]/.test(attachment.name) || typeof attachment.content !== 'string' ||
        !attachment.content.length || attachment.content.length > Math.ceil(maxAttachmentBytes / 3) * 4 ||
        attachment.content.length % 4 !== 0 || !/^[A-Za-z0-9+/]*={0,2}$/.test(attachment.content)) {
      return res.status(400).json({ error: 'Attach a PDF, DOC, or DOCX file up to 3 MB.' });
    }
    const content = Buffer.from(attachment.content, 'base64');
    if (!content.length || content.length > maxAttachmentBytes) {
      return res.status(400).json({ error: 'Attachment must be no larger than 3 MB.' });
    }
    attachments.push({ filename: attachment.name, content });
  }
  if (!process.env.GOOGLE_WORKSPACE_USER || !process.env.GOOGLE_WORKSPACE_APP_PASSWORD) {
    return res.status(503).json({ error: 'Online sending is temporarily unavailable. Please email contact@metalist.co.in directly. Your message has not been sent.' });
  }
  const transport = nodemailer.createTransport({
    host: 'smtp.gmail.com', port: 465, secure: true,
    auth: { user: process.env.GOOGLE_WORKSPACE_USER, pass: process.env.GOOGLE_WORKSPACE_APP_PASSWORD },
    connectionTimeout: 10000, greetingTimeout: 10000, socketTimeout: 20000,
    disableFileAccess: true, disableUrlAccess: true
  });
  try {
    const result = await transport.sendMail({
      from: { name: 'Metalist Website', address: process.env.GOOGLE_WORKSPACE_USER },
      to: recipient,
      replyTo: { name: name.trim(), address: email.trim() },
      subject: 'Website inquiry',
      text: `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`,
      attachments
    });
    if (!result.accepted?.some(address => address.toLowerCase() === recipient)) throw new Error('Recipient not accepted');
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'We could not confirm sending. Please email contact@metalist.co.in directly or try again later.' });
  } finally {
    transport.close();
  }
};
