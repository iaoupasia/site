import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('La vitrine nouvelle generation n annonce aucune ancienne promotion', async () => {
  const html = await readFile(new URL('../work-p1/experience-2026.html', import.meta.url), 'utf8');
  assert.match(html, /id="xp-accueil"/);
  assert.match(html, /LE FUTUR EST/);
  assert.match(html, /IA est un outil/);
  assert.match(html, /id="xp-defi"/);
  assert.doesNotMatch(html, /RED DROP|BLACK FRIDAY|Les portes s.ouvrent/i);
  assert.doesNotMatch(html, /13.000 visiteurs|faux compteur|visiteurs uniques/i);
});

test('Les boutons renvoient a des parcours existants', async () => {
  const html = await readFile(new URL('../work-p1/experience-2026.html', import.meta.url), 'utf8');
  const source = await readFile(new URL('../work-p1/index.html', import.meta.url), 'utf8');
  for (const id of ['creative-lab','trust-lab','trust-challenge','quiz','rejoindre']) {
    assert.ok(html.includes('href="#'+id+'"'), 'CTA manquant : '+id);
    assert.ok(source.includes('id="'+id+'"'), 'Ancre source absente : '+id);
  }
  for(const path of ['/studio.html','/lab-3d.html','/avant-premieres.html','/refuges-sonores.html','/qui-sommes-nous.html']) {
    assert.ok(html.includes('href="'+path+'"'), 'Lien manquant : '+path);
  }
});

test('L experience est utilisable avec un clavier et sans animation', async () => {
  const css = await readFile(new URL('../work-p1/experience-2026.css',import.meta.url),'utf8');
  const html = await readFile(new URL('../work-p1/experience-2026.html',import.meta.url),'utf8');
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion:reduce/);
  assert.match(css, /max-width:680px/);
  assert.match(html, /<details>/);
  assert.match(html, /<summary>/);
  assert.match(html, /aria-labelledby=/);
});

test('Le build protege la boutique, les brouillons et la verite des chiffres', async () => {
  const code = await readFile(new URL('../scripts/build-preview.mjs',import.meta.url),'utf8');
  assert.match(code, /experience-2026\.html/);
  assert.match(code, /experience-2026\.css/);
  assert.match(code, /noindex, nofollow/);
  assert.match(code, /index, follow/);
  assert.match(code, /RED DROP historique archive/);
  for(const path of ['administration-medias.html','test-paiement.html','boutique-test.html']) {
    assert.ok(code.includes(path),'Page de brouillon doit rester privee : '+path);
  }
});
