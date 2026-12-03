const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const pages = ['index.html','home.html','about.html','services.html','projects.html','team.html','team-detail.html','contact.html','faq.html','under-construction.html'];
test('public pages have valid local references, unique IDs and parseable inline scripts', () => {
  for (const file of pages) {
    const html = fs.readFileSync(file,'utf8');
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
    assert.equal(new Set(ids).size, ids.length, `${file}: duplicate IDs`);
    for (const [,url] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (/^(?:https?:|mailto:|tel:|data:|#)/.test(url)) continue;
      const target = decodeURIComponent(url.split(/[?#]/)[0]);
      assert.ok(fs.existsSync(path.resolve(target)), `${file}: missing ${target}`);
    }
    for (const [,script] of html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)) {
      new vm.Script(script,{filename:file});
    }
  }
  for (const file of fs.readdirSync('js').filter(f=>f.endsWith('.js'))) new vm.Script(fs.readFileSync(path.join('js',file),'utf8'),{filename:file});
});
test('all project and director data references real images and unique IDs', () => {
  const context = {window:{}};
  vm.runInNewContext(fs.readFileSync('js/data.js','utf8'),context);
  for (const records of [context.window.METALLIST_DATA.projects,context.window.METALLIST_DATA.directors]) {
    assert.equal(new Set(records.map(r=>r.id)).size, records.length);
    for (const record of records) if (record.image) assert.ok(fs.existsSync(record.image),record.image);
  }
});
