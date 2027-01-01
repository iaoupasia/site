import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

const root = new URL('../', import.meta.url);
const js = await readFile(new URL('bal-2027.js', root), 'utf8');
const read = path => readFile(new URL(path, root), 'utf8');
const times = [
  ['09:26:59','DANSE DANS','00 : 00 : 01'],
  ['09:27:00','EN PISTE','DANSE !'],
  ['09:27:30','REVANCHE DANS','01 : 59 : 30'],
  ['11:27:00','FIN DU BAL DANS','00 : 33 : 00'],
  ['12:00:00','À TON RYTHME','27 SECONDES']
];
test('Le même horaire de Paris est utilisé partout, même après le bal',()=>{
 let now, next;
 const nodes = {};
 const document = {getElementById(id) {
  if (id === 'bal-home-slot') return null;
  return nodes[id] ??= {classList:{toggle(){}},setAttribute(){}};
 },querySelector(){return null;}};
 const context={document,Date:{now:()=>now,parse:Date.parse},setTimeout:f=>next=f,confetti(){}};
 for (const [time,header,display] of times) {
   now=Date.parse('2027-01-01T'+time+'Z');
   if (!next) runInNewContext(js,context);
   else {const f=next;next=null;f();}
   assert.equal(nodes.when.textContent,header);
   assert.equal(nodes.digits.textContent,display);
   assert.equal(nodes.bigTime.textContent,display);
 }
 assert.equal(next,null);
});
test('Le jeu partagé et la danse restent accessibles sans compte',async()=>{
 const page=await read('reveillon-2027.html');
 const home=await read('work-p1/experience-2026.html');
 assert.match(home,/href="\/reveillon-2027"/);
 assert.match(page,/id="dance"/);
 assert.match(page,/id="match"/);
 assert.doesNotMatch(page,/facebook.com\/live\/producer/);
 for (const name of ['defi-27.mp4','bal-pyjama.webp']) {
   const path='public-media/minuit/'+name;
   assert.ok(page.includes('/'+path));
   assert.ok((await stat(new URL(path,root))).size>10000);
 }
});
