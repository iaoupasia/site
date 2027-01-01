import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { vague } from '../editorial/vague.mjs';
const read = f=>readFile(new URL('../'+f,import.meta.url),'utf8');

test('27 artistes et sources • les deux versions restent identifiables', async () => {
  assert.equal(new Set(vague.map(v=>v[0])).size,27);
  for (const [,place,question,url] of vague) {
    assert.ok(place && question && url.startsWith('https://'));
  }
  const html = await read('passe-le-micro.html');
  for(const name of ['hommage.mp3','hommage.mp4','hommage.vtt']){
    assert.ok(html.includes('/public-media/vague/'+name));
    assert.ok((await read('reveillon-2027.js')).includes('/public-media/vague/'+name));
  }
  assert.match(await read('public-media/vague/hommage.vtt'),/JoeyStarr, archive/);
});
test('Le bal de nuit passe minuit à Paris, puis reprend en accès libre',async()=>{
  const js=await read('bal-2027.js');
  const nodes={};
  const document={getElementById(id){
    if(id==='bal-home-slot') return null;
    return nodes[id] ??= {classList:{toggle(){}},setAttribute(){}};
  },querySelector(){return null;}};
  let next, now;
  const context={document,Date:{now:()=>now,parse:Date.parse},setTimeout:f=>next=f,confetti(){}};
  for(const [stamp,expected] of [
    ['01T18:59:59','00 : 00 : 01'],['01T19:00:00','00 : 27 : 00'],
    ['01T19:27:00','DANSE !'],['01T19:27:30','02 : 32 : 30'],['01T22:00:00','05 : 00 : 00'],
    ['02T00:00:00','03 : 00 : 00'],['02T03:00:00','27 SECONDES']
  ]) {
    now=Date.parse('2027-01-'+stamp+'+01:00');
    if(!next) runInNewContext(js,context);
    else {const f=next;next=null;f();}
    assert.equal(nodes.digits.textContent,expected);
  }
  assert.equal(next,null);
  assert.match(nodes['bal-art'].src,/bal-pyjama.webp/);
});
