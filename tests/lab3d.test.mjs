import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const page=await readFile(new URL("../lab-3d.html",import.meta.url),"utf8");

test("le simulateur LAB 3D est accessible et expose ses douze univers",()=>{
  assert.equal((page.match(/data-cat="/g)||[]).length,12);
  for(const id of ["idea-form","idea","type","categoryWeight","quantity","color","delivery","live","r-total","feedback"])
    assert.match(page,new RegExp('id="'+id+'"'));
  assert.match(page,/Creality K1C/);
  assert.match(page,/STL/);
  assert.match(page,/labrech44@iaoupasia\.com/);
});

test("barème 3D et options conformes au dossier de préproduction",()=>{
  for(const amount of ["12.9","22.9","39.9","64.9","14.9","1.99"])
    assert.match(page,new RegExp(amount.replace(".","\\.")));
  assert.match(page,/file-basic/);
  assert.match(page,/file-premium/);
  assert.match(page,/value="custom"/);
  assert.match(page,/value="digital"/);
});

test("aucun encaissement, pas de téléversement implicite et pas de livraison promise",()=>{
  assert.match(page,/aucun paiement sur cette page/);
  assert.match(page,/ne sera pas téléversé/);
  assert.match(page,/frais à confirmer/);
  assert.doesNotMatch(page,/sk_live_|whsec_|https:\/\/checkout\.stripe\.com\//);
  assert.doesNotMatch(page,/<form[^>]*action=/i);
  assert.doesNotMatch(page,/fetch\(/);
});
