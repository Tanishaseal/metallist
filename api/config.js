export default function handler(req, res) {
  // Security: only allow GET and HEAD requests
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  // Security & Cache headers: prevent caching so maintenance status changes propagate immediately
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  // If IS_WEBSITE_ACTIVE is strictly 'false', we return false. Otherwise, true.
  const isActive = process.env.IS_WEBSITE_ACTIVE !== 'false';
  res.status(200).json({ IS_WEBSITE_ACTIVE: isActive });
}
