import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {JSDOM} from 'jsdom';
const js=fs.readFileSync('dist/app.js','utf8'),html=fs.readFileSync('dist/index.html','utf8'),journeys=JSON.parse(fs.readFileSync('src/journeys.json'));
function page(){const dom=new JSDOM(html,{url:'https://static.example/',runScripts:'outside-only',pretendToBeVisual:true});const w=dom.window;w.scrollTo=()=>{};w.print=()=>{};w.fetch=()=>{throw Error('Unexpected network request');};w.matchMedia=()=>({matches:false,addEventListener(){}});w.eval(js);return dom;}
test('static assets, image hashes and backend removal',()=>{
 assert.ok(!/fetch\(|\/api\/|signin-with-chatgpt|shared-photo\//.test(js+html));
 assert.ok(!html.includes('owner-nav'));
 for(const p of JSON.parse(fs.readFileSync('photo-manifest.json'))){const b=fs.readFileSync('dist/assets/photos/'+p.file);assert.equal(b.length,p.bytes);assert.equal(crypto.createHash('sha256').update(b).digest('hex'),p.sha256);}
});
test('every journey, every outward/return step and public route renders with valid local images',()=>{
 const dom=page(),w=dom.window;
 for(const j of journeys)for(const leg of ['outward','return']){
 w.location.hash=leg+'/'+j.id;
 w.eval('render();');
 const count=w.eval('steps(currentRoute()).length');
 for(let i=0;i<count;i++){w.document.querySelectorAll('[data-step]')[i].click();const d=w.document.querySelector('.guidance');assert.ok(d);assert.equal(d.open,false);d.open=true;assert.ok(d.textContent.includes('More guidance'));d.open=false;
 for(const img of w.document.querySelectorAll('main img'))assert.ok(fs.existsSync('dist/'+img.getAttribute('src')));
 }}
 for(const route of ['home','favourites','confidence','details/'+journeys[0].id,'complete/'+journeys[0].id]){w.location.hash=route;w.eval('render()');assert.ok(w.document.querySelector('main').textContent.trim());}
 dom.window.close();
});
test('favourites, filters, reading options, help and breathing controls',()=>{
 const dom=page(),w=dom.window,d=w.document;
 d.querySelector('[data-favourite]').click();assert.equal(JSON.parse(w.localStorage.getItem('travel-favourites')).length,1);
 d.querySelector('[data-favourite]').click();assert.equal(JSON.parse(w.localStorage.getItem('travel-favourites')).length,0);
 const filter=d.querySelector('#destination-filter');filter.value=journeys[0].destinationName;filter.dispatchEvent(new w.Event('change'));assert.equal(d.querySelectorAll('.journey-card').length,1);
 d.querySelector('#text-size').click();assert.ok(d.body.classList.contains('larger-text'));
 d.querySelector('#help-open').click();assert.ok(d.querySelector('#help-dialog').open);
 w.location.hash='confidence';w.eval('render()');d.querySelector('#breathe').click();assert.equal(d.querySelector('#breathe').textContent,'Stop');assert.equal(d.querySelector('#breath-count').textContent,'Breathe In');d.querySelector('#breathe').click();assert.equal(d.querySelector('#breathe').textContent,'Start breathing');
 dom.window.close();
});
test('step navigation, reminders, printing and persistent favourites',()=>{
 const dom=page(),w=dom.window,d=w.document,j=journeys[0];
 try{d.querySelector('[data-favourite]').click();w.eval('loadState()');assert.equal(d.querySelector('[data-favourite]').getAttribute('aria-pressed'),'true');
 w.location.hash='outward/'+j.id;w.eval('render()');d.querySelectorAll('[data-step]')[0].click();d.querySelector('#next').click();assert.ok(d.querySelector('.journey-bar').textContent.includes('Step 2'));d.querySelector('#previous').click();assert.ok(d.querySelector('.journey-bar').textContent.includes('Step 1'));
 d.querySelectorAll('[data-step]')[7].click();d.querySelector('.guidance').open=true;d.querySelector('#reminder-minutes').value='1';d.querySelector('#set-reminder').click();assert.ok(d.querySelector('#reminder-status').textContent.includes('Reminder set'));d.querySelector('#cancel-reminder').click();assert.equal(d.querySelector('#reminder-status').textContent,'Reminder cancelled.');
 d.querySelector('#print-journey').click();assert.ok(d.querySelector('#print-guide').textContent.includes(j.startName));
 }finally{dom.window.close();}
});
