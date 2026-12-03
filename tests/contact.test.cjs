const { test } = require('node:test');
const assert = require('node:assert/strict');
const nodemailer = require('nodemailer');
const handler = require('../api/contact');

const valid = { name: 'QA Visitor', email: 'visitor@example.com', message: 'Please discuss this engineering project.' };
async function request(body = valid, options = {}) {
  let status, payload;
  const headers = {};
  await handler({ method: 'POST', headers: { 'content-type': 'application/json', host: 'example.com', origin: 'https://example.com' }, body, ...options }, {
    setHeader(key,value) { headers[key] = value; },
    status(code) { status = code; return this; },
    json(data) { payload = data; return this; }
  });
  return { status, payload, headers };
}
test('contact endpoint validates requests and reports transport outcomes honestly', async () => {
  const createTransport = nodemailer.createTransport;
  const oldUser = process.env.GOOGLE_WORKSPACE_USER;
  const oldPassword = process.env.GOOGLE_WORKSPACE_APP_PASSWORD;
  let sent, fail = false, accepted = true;
  nodemailer.createTransport = options => {
    assert.equal(options.host, 'smtp.gmail.com');
    assert.equal(options.secure, true);
    return { async sendMail(mail) { sent = mail; if (fail) throw new Error('SMTP failure'); return { accepted: accepted ? ['contact@metalist.co.in'] : [] }; }, close() {} };
  };
  try {
    delete process.env.GOOGLE_WORKSPACE_USER;
    delete process.env.GOOGLE_WORKSPACE_APP_PASSWORD;
    assert.equal((await request()).status, 503);
    assert.equal((await request(valid,{method:'GET'})).status, 405);
    assert.equal((await request(valid,{headers:{'content-type':'text/plain'}})).status, 415);
    assert.equal((await request(valid,{headers:{'content-type':'application/json',host:'example.com',origin:'https://evil.example'}})).status, 403);
    for (const body of [null, [], '{', {...valid,name:'A'}, {...valid,email:'bad'}, {...valid,message:'short'}, {...valid,website:'spam'}, {...valid,name:'Name\r\nBcc: x'}, {...valid,attachment:{name:'test.exe',content:'YWJj'}}, {...valid,attachment:{name:'a.pdf',content:'?'}}, {...valid,attachment:{name:'../a.pdf',content:'YWJj'}}, {...valid,attachment:{name:'a.pdf',content:'A'.repeat(4194308)}}]) {
      assert.equal((await request(body)).status, 400);
    }
    process.env.GOOGLE_WORKSPACE_USER = 'sender@example.com';
    process.env.GOOGLE_WORKSPACE_APP_PASSWORD = 'test-only';
    assert.equal((await request({...valid,attachment:{name:'scope.pdf',content:Buffer.from('%PDF-test').toString('base64')}})).status, 200);
    assert.equal(sent.to, 'contact@metalist.co.in');
    assert.equal(sent.from.address, 'sender@example.com');
    assert.equal(sent.replyTo.address, valid.email);
    assert.equal(sent.attachments[0].content.toString(), '%PDF-test');
    fail = true;
    assert.equal((await request()).status, 502);
    fail = false; accepted = false;
    assert.equal((await request()).status, 502);
  } finally {
    nodemailer.createTransport = createTransport;
    if (oldUser === undefined) delete process.env.GOOGLE_WORKSPACE_USER; else process.env.GOOGLE_WORKSPACE_USER = oldUser;
    if (oldPassword === undefined) delete process.env.GOOGLE_WORKSPACE_APP_PASSWORD; else process.env.GOOGLE_WORKSPACE_APP_PASSWORD = oldPassword;
  }
});
