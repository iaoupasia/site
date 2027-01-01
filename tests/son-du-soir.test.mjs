import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
const read = f=>readFile(new URL('../'+f,import.meta.url),'utf8');

test('Le son du soir est accessible depuis le site et le bal',async()=>{
 for(const page of ['work-p1/experience-2026.html','reveillon-2027.html','sitemap.xml']){
  assert.ok((await read(page)).includes('/passe-le-micro'));
 }
 const page=await read('passe-le-micro.html');
 const tracks=await read('reveillon-2027.js');
 for(const name of ['affiche.webp','micro.mp3','micro.mp4','micro.vtt']){
  for (const text of [page,tracks]) assert.ok(text.includes('/public-media/son/'+name));
 }
 assert.doesNotMatch(page,/autoplay|Montage_prive|<iframe/i);
 assert.ok(page.includes('EJsmkNp3xDo'));
 assert.deepEqual((await readdir(new URL('../public-media/son/',import.meta.url))).sort(),['affiche.webp','micro.mp3','micro.vtt']);
 assert.ok((await read('public-media/son/micro.vtt')).startsWith('WEBVTT'));
});
