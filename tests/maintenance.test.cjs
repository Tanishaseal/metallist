const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
test('a hosted page reopens even when its static maintenance flag is stale', async () => {
 const redirects = [];
 const location = { protocol: 'https:', hostname: 'metalist.example', pathname: '/', port: '8443', replace: url => redirects.push(url) };
 let requests = 0;
 const context = {
   window: { location, ENV_CONFIG: { IS_WEBSITE_ACTIVE: false } },
   AbortController, setTimeout, clearTimeout,
   fetch: async () => {
     requests++;
     return { ok: true, json: async () => ({ IS_WEBSITE_ACTIVE: true }) };
   }
 };
 vm.runInNewContext(fs.readFileSync('js/site-status.js', 'utf8'), context);
 await new Promise(resolve => setImmediate(resolve));
 assert.equal(requests, 1);
 assert.deepEqual(redirects, []);
});
test('maintenance polling uses server status instead of stale active browser config', async () => {
 const html=fs.readFileSync('under-construction.html','utf8');
 const source=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];
 const redirects=[];
 let active=false;
 const location={protocol:'https:',hostname:'metalist.example',replace:url=>redirects.push(url)};
 const context={window:{ENV_CONFIG:{IS_WEBSITE_ACTIVE:true},location},location,setInterval(){},fetch:async()=>({ok:true,json:async()=>({IS_WEBSITE_ACTIVE:active})})};
 vm.createContext(context);vm.runInContext(source,context);
 context.checkWebsiteStatus();await new Promise(r=>setImmediate(r));
 assert.deepEqual(redirects,[]);
 active=true;context.checkWebsiteStatus();await new Promise(r=>setImmediate(r));
 assert.deepEqual(redirects,['index.html']);
});
