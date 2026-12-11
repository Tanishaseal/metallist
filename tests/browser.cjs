const playwright = require('playwright');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'scratch/qa');
fs.mkdirSync(output, {recursive:true});
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml','.mp4':'video/mp4','.ico':'image/x-icon'};
const server = http.createServer((req,res)=>{
 const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname));
 if (!file.startsWith(root+path.sep)) return res.writeHead(403).end();
 fs.readFile(file,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(err?'Not found':data);});
});
const pages = ['index.html','home.html','about.html','services.html','projects.html','team.html','team-detail.html','contact.html','faq.html','under-construction.html'];
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base = `http://127.0.0.1:${server.address().port}/`;
 const engine = process.env.BROWSER_ENGINE || 'chromium';
 const executablePath = process.env.BROWSER_PATH || (engine === 'chromium' && process.platform === 'win32' ? 'C:/Program Files/Google/Chrome/Application/chrome.exe' : undefined);
 const browser = await playwright[engine].launch({executablePath,headless:true});
 const results=[], externalFailures=new Set();
 let completed = false;
 try {
  for(const [width,height] of [[320,740],[375,812],[768,1024],[1024,768],[1280,900],[1920,1080],[844,390]]) {
   const page = await browser.newPage({viewport:{width,height},reducedMotion:'reduce'});
   const errors=[],missing=[];
   page.on('pageerror',e=>errors.push(e.message));
   page.on('requestfailed',r=>{if(!r.url().startsWith(base) && !/abort|cancel/i.test(r.failure()?.errorText || ''))externalFailures.add(new URL(r.url()).hostname);});
   page.on('response',r=>{if(r.status()>=400&&r.url().startsWith(base))missing.push(r.url());});
   for(const file of pages) {
    errors.length=0;missing.length=0;
    await page.goto(base+file,{waitUntil:'domcontentloaded'});
    await page.evaluate(async()=>{
      document.querySelectorAll('img[loading]').forEach(i=>i.loading='eager');
      await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})));
    });
    await page.waitForTimeout(150);
    const state=await page.evaluate(()=>({
     broken:[...document.images].filter(i=>!i.closest('.leaflet-container')&&!i.naturalWidth).map(i=>i.getAttribute('src')),
     overflow:document.documentElement.scrollWidth>innerWidth,
     clipped:[...document.querySelectorAll('main *,footer *, .header-inner > *')].filter(e=>{
       const r=e.getBoundingClientRect();
       if(!r.width || (r.right<=innerWidth+1&&r.left>=-1))return false;
       // Offscreen slides and map tiles intentionally live inside clipping containers.
       if(e.closest('.lp-carousel-wrapper,.client-marquee-container,.bechtel-carousel-viewport,.news-card-viewport,.leaflet-container'))return false;
       return true;
     }).map(e=>({tag:e.tagName,cls:String(e.className),text:e.textContent.trim().slice(0,40)})).slice(0,8)
    }));
    results.push({file,width,height,errors:[...errors],missing:[...missing],...state});
    assert.deepEqual(errors,[],`${file} ${width}: JS errors`);
    assert.deepEqual(missing,[],`${file} ${width}: missing local resource`);
    assert.deepEqual(state.broken,[],`${file} ${width}: broken image`);
    assert.equal(state.overflow,false,`${file} ${width}: document overflow`);
    assert.deepEqual(state.clipped,[],`${file} ${width}: clipped content`);
    if(width===375&&['index.html','projects.html','contact.html','team.html'].includes(file))await page.screenshot({path:path.join(output,file+'.png'),fullPage:true});
    if(file!=='under-construction.html' && width<=1024) {
      await page.locator('.mobile-toggle').click();
      assert.equal(await page.locator('.mobile-toggle').getAttribute('aria-expanded'),'true');
      await page.keyboard.press('Tab');
      assert.equal(await page.evaluate(()=>document.activeElement.classList.contains('mobile-nav-link')),true);
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('.mobile-toggle').getAttribute('aria-expanded'),'false');
      assert.equal(await page.evaluate(()=>document.body.style.overflow),'');
    }
   }
   await page.close();
  }
  const page=await browser.newPage({viewport:{width:375,height:812},reducedMotion:'reduce'});
  await page.goto(base+'team.html');
  const cards=page.locator('.team-grid-card');
  for(let i=0;i<await cards.count();i++) {
    await cards.nth(i).focus();await page.keyboard.press('Enter');
    assert.equal(await page.locator('#teamModalOverlay').evaluate(e=>e.classList.contains('active')),true);
    assert.equal(await page.evaluate(()=>document.activeElement.id),'teamModalClose');
    await page.keyboard.press('Shift+Tab');
    assert.equal(await page.evaluate(()=>document.activeElement.tagName),'A');
    await page.keyboard.press('Escape');
    assert.equal(await cards.nth(i).evaluate(e=>e===document.activeElement),true);
  }
  const ids=await page.evaluate(()=>METALLIST_DATA.directors.map(d=>d.id));
  for(const id of ids) {
    await page.goto(base+'team-detail.html?id='+id);
    assert.ok((await page.locator('#profile-container').innerText()).length>200);
  }
  await page.goto(base+'team-detail.html?id=does-not-exist');
  assert.match(await page.locator('#profile-container').innerText(),/Profile Not Found/);
  await page.route('**/leaflet.js',r=>r.abort());
  await page.route('https://unpkg.com/**',r=>r.abort());
  await page.goto(base+'projects.html?id=16_8');
  assert.ok(await page.locator('.map-client-item').count()>0);
  assert.match(await page.locator('#mapDetailsPanel').innerText(),/project scope/i);
  await page.locator('.map-client-item').first().focus();await page.keyboard.press('Enter');
  assert.equal(await page.locator('.map-client-item.active').count(),1);
  await page.goto(base+'faq.html');
  await page.evaluate(async () => {
    const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
    window.scrollTo({top: 450, behavior: 'instant'});
    await frame(); await frame();
    if (!document.querySelector('.site-header').classList.contains('header-hidden')) throw new Error('Header did not hide on downward scroll');
    for (let i = 0; i < 8; i++) {
      window.scrollBy({top: -5, behavior: 'instant'});
      await frame(); await frame();
    }
    if (document.querySelector('.site-header').classList.contains('header-hidden')) throw new Error('Header stayed hidden after slow upward scroll');
  });
  const faq=page.locator('[aria-controls^="faq-answer-"]').first();
  const expanded=await faq.getAttribute('aria-expanded');
  await faq.focus();await page.keyboard.press('Enter');
  assert.notEqual(await faq.getAttribute('aria-expanded'),expanded);
  await page.goto(base+'index.html');
  await page.locator('#lpNextBtn').click();
  assert.equal(await page.locator('.lp-card.active').count(),1);
  assert.equal(await page.locator('.lp-card.active').getAttribute('tabindex'),'0');
  await page.goto(base+'contact.html');
  await page.locator('#contactName').fill('QA Visitor');
  await page.locator('#contactEmail').fill('qa@example.com');
  await page.locator('#contactMessage').fill('Please discuss this engineering project.');
  await page.locator('#contactFile').setInputFiles({name:'test.exe',mimeType:'application/octet-stream',buffer:Buffer.from('test')});
  assert.match(await page.locator('#contactFormStatus').innerText(),/Invalid File Type/);
  await page.locator('#contactFile').setInputFiles({name:'scope.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-test')});
  let submitted;
  await page.route('**/api/contact',r=>{submitted=r.request().postDataJSON();return r.fulfill({status:503,contentType:'application/json',body:JSON.stringify({error:'Sending unavailable; message not sent.'})});});
  await page.locator('#contactSubmitBtn').click();
  await page.waitForFunction(()=>!document.querySelector('#contactSubmitBtn').disabled);
  assert.match(await page.locator('#contactFormStatus').innerText(),/not sent/);
  assert.equal(await page.locator('#contactName').inputValue(),'QA Visitor');
  assert.equal(submitted.attachment.name,'scope.pdf');
  await page.unroute('**/api/contact');
  await page.route('**/api/contact',r=>r.fulfill({status:200,contentType:'application/json',body:'{"ok":true}'}));
  await page.locator('#contactSubmitBtn').click();
  await page.waitForFunction(()=>!document.querySelector('#contactSubmitBtn').disabled);
  assert.match(await page.locator('#contactFormStatus').innerText(),/accepted for delivery/);
  assert.equal(await page.locator('#contactName').inputValue(),'');
  await page.close();
  completed = true;
  console.log(`PASS: ${results.length} page/viewport checks; menu, profiles, dialogs, map fallback/deep link, FAQ, carousel, form error/success and attachments.`);
  console.log('External hosts with failed requests:',[...externalFailures]);
 } finally {
  fs.writeFileSync(path.join(output,`browser-results-${engine}.json`),JSON.stringify({completed,results,externalFailures:[...externalFailures]},null,2));
  await browser.close();server.close();
 }
})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
