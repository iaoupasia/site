import { cp, mkdir, readdir, rm, stat, writeFile } from 'node:fs/promises';

const output = new URL('../dist/', import.meta.url);
const root = new URL('../', import.meta.url);

await rm(output, { recursive: true, force: true });
await mkdir(output);

const publicExtensions = /\.(?:html|css|js|jpg|jpeg|png|webp|gif|svg|ico|mp4|webm|mp3|m4a|ogg|woff2?|ttf|json|txt|xml|pdf)$/i;
for (const entry of await readdir(root, { withFileTypes: true })) {
  if (entry.isFile() && publicExtensions.test(entry.name)) {
    await cp(new URL(entry.name, root), new URL(entry.name, output));
  }
}
// Copy only intentionally published media folders, never arbitrary project directories.
for (const folder of ['assets', 'public-media']) {
  const input = new URL(folder + '/', root);
  try {
    if ((await stat(input)).isDirectory()) {
      await cp(input, new URL(folder + '/', output), { recursive: true });
    }
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
}
// Billable Worker invocations are limited to /api routes; static pages and media remain static.
await writeFile(new URL("_routes.json", output), JSON.stringify({ version: 1, include: ["/api/*"], exclude: [] }, null, 2));
// Preview deployments must not be indexed; production pages remain indexable.
const isProduction = process.env.CONTEXT === 'production' || (process.env.CF_PAGES === '1' && process.env.CF_PAGES_BRANCH === 'main');
if (!isProduction) {
  await writeFile(new URL('_headers', output), '/*\n  X-Robots-Tag: noindex, nofollow\n');
}


// Reprise P1 du Work du 11 decembre 2026 : pages publiques uniquement.
// Conserver les modules et API Cloudflare construits dans le depot actuel.
const work = new URL('../work-p1/', import.meta.url);
const xpHero = await (await import('node:fs/promises')).readFile(new URL('experience-2026.html', work), 'utf8');
const xpCss = await (await import('node:fs/promises')).readFile(new URL('experience-2026.css', work), 'utf8');
const xpNav = '<nav class="onglets" aria-label="Explorer le site"><a href="/vibrations/">Vibrations &amp; Vérité</a><a href="/voix-citoyenne/">La Voix citoyenne</a><a href="/boutique.html">Boutique</a><a href="#xp-univers">Découvrir</a><a href="#creative-lab">Créer</a><a href="#trust-lab">Vérifier</a><a href="/lab-3d.html">Lab 3D</a><a href="/studio.html">Films &amp; sons</a><a href="/avant-premieres.html">Les Sept Étincelles</a><a href="/qui-sommes-nous.html">Qui sommes-nous ?</a></nav>';
const restoredPublicPages = [
  'index.html', 'avant-premieres.html', 'boutique.html', 'studio.html',
  'lab-3d.html', 'qui-sommes-nous.html', 'refuges-sonores.html',
  'mer-de-saint-malo.html', 'notice-securite-figurines.html'
];
for (const name of restoredPublicPages) {
  let html = await (await import('node:fs/promises')).readFile(new URL(name, work), 'utf8');
  // No original archive admin/test pages are ever copied into the public build.
  // Pages publiques seulement : ne jamais conserver le noindex de l'archive de pre-ouverture.
  html = html.replace(/<meta name="robots" content="noindex, nofollow">/gi, '<meta name="robots" content="index, follow">');
  html = html.replace(/<\/head>/i,'<link rel="stylesheet" href="/recuperation-media.css"><link rel="stylesheet" href="/experience-2026.css?v=micro1"><script defer src="/recuperation.js"></script></head>');
  if (name === 'index.html') {
    // La nouvelle page d'accueil remplace les anciennes campagnes, sans supprimer les vrais services.
    html = html.replace(/<title>[^<]*<\/title>/i, '<title>IA OU PAS IA ? | Créer, vérifier, fabriquer — l’IA pour les humains</title>');
    html = html.replace(/<meta name="description" content="[^"]*">/i, '<meta name="description" content="IA OU PAS IA : création, impression 3D, musique et engagement citoyen à Rennes. Découvrez Vibrations &amp; Vérité, nos artistes et notre méthode de vérification.">');
    html = html.replace(/<nav class="onglets" aria-label="Sections du site">[\s\S]*?<\/nav>/i, xpNav);
    html = html.replace(/<main id="haut">/i, '<main id="haut">\n' + xpHero);
    if (!html.includes('id="xp-accueil"') || !html.includes('id="xp-paths-title"')) throw Error('Accueil nouvelle experience absent');
    // La promo RED DROP (decembre 1-4) ne doit plus etre dans le HTML public.
    const oldPromo = /<section\b[^>]*\bid="red-drop"[^>]*>/i.exec(html);
    const rdStart = oldPromo ? oldPromo.index : -1;
    if (rdStart > -1) {
      const sectionTag = /<\/?section\b[^>]*>/gi;
      sectionTag.lastIndex = rdStart;
      let depth = 0, end = -1, match;
      while ((match = sectionTag.exec(html))) {
        depth += /^<\/section/i.test(match[0]) ? -1 : 1;
        if (depth === 0) { end = sectionTag.lastIndex; break; }
      }
      if (end < 0) throw Error('Section RED DROP mal formee');
      html = html.slice(0, rdStart) + '<!-- RED DROP historique archive (non publie) -->' + html.slice(end);
      // Supprimer aussi la regle CSS ponctuelle d'archivage, devenue inutile.
      html = html.replace(/\[id="red-drop"\]\{display:none!important\}/g, '');
    }
    // L'ancien splash de Noel reste une archive invisible; le parcours est dans la nouvelle vitrine.
    html = html.replace(/<section aria-labelledby="lab3d-title" id="lab3d-first"/i, '<section aria-labelledby="lab3d-title" id="lab3d-first" hidden');
    html = html.replace(/<section id="noel-2026" class="nf-hero"/i, '<section id="noel-2026" class="nf-hero" hidden');
    html = html.replace(/<body>/i, '<body>\n<a class="xp-skip" href="#xp-accueil">Aller au contenu</a>');
    html = html.replace('Un seul porte-monnaie. Deux labs.', 'Un solde pour toute la boutique');
    html = html.replace('Tes IAcoins servent à créer comme à vérifier. Un compte, un solde, zéro abonnement.', 'On prépare un solde IAcoins utilisable dans toute la boutique, pour la création, la vérification, la 3D et les autres prestations.');
    html = html.replace('<a href="/zone-nocturne.html">Zone nocturne · 18+</a>', '<a href="/boutique.html#dark">DARK</a>');
  }
  // SEO P1 : un seul H1 dans l'accueil assemble, les titres historiques ne pilotent plus la page.
  if (name === 'index.html') {
    html = html.replace(/<h1 class="logo logo-grand">([\s\S]*?)<\/h1>/i, '<div class="logo logo-grand">$1</div>');
    html = html.replace(/<h1>À THOFOU,<br><em>NOËL S'ALLUME.<\/em><\/h1>/i, "<h2>À THOFOU,<br><em>NOËL S'ALLUME.</em></h2>");
    html = html.replace(/<h1 id="titre-edition">([\s\S]*?)<\/h1>/i, '<h2 id="titre-edition">$1</h2>');
    html = html.replace(/<meta property="og:title" content="[^"]*">/i, '<meta property="og:title" content="IA OU PAS IA ? | Création, musique et voix citoyennes">');
    html = html.replace(/<meta property="og:description" content="[^"]*">/i, '<meta property="og:description" content="Vibrations &amp; Vérité, La Voix citoyenne et nos créations : la technologie au service de l’humain, avec des sources pour comprendre.">');
    const h1Count = (html.match(/<h1\b/gi) || []).length;
    if (h1Count !== 1) throw Error('Accueil SEO : un seul H1 attendu, reçu ' + h1Count);
  }
  // Une URL canonique stable par vraie page publique, sans indexer les brouillons.
  if (!/<link\b[^>]*rel=["']canonical["']/i.test(html)) {
    const canonicalUrl = name === 'index.html' ? 'https://www.iaoupasia.com/' : 'https://www.iaoupasia.com/' + name;
    html = html.replace(/<\/head>/i, '<link rel="canonical" href="' + canonicalUrl + '"></head>');
  }
  if (name === 'boutique.html') {
    html = html.replace(/<details>\s*<summary>Simulation de paiement<\/summary>[\s\S]*?<\/details>/gi,'');
    html = html.replace(/<a[^>]*href="\/test-paiement\.html[^"]*"[^>]*>[^<]*<\/a>/gi,'');
    html = html.replace(/href="\/preparation-livraison\.html"/g,'href="mailto:labrech44@iaoupasia.com?subject=Question%20livraison"');
    html = html.replace(/href="\/conditions-vente-projet\.html"/g,'href="/boutique-achat.html"');
  }
  await writeFile(new URL(name, output), html);
}
const commonStylesheet = await (await import('node:fs/promises')).readFile(new URL('recuperation.css',work), 'utf8');
const commonScript = await (await import('node:fs/promises')).readFile(new URL('bridge.js',work), 'utf8');
await writeFile(new URL('recuperation.css',output),commonStylesheet);
await writeFile(new URL('experience-2026.css',output),xpCss);
await writeFile(new URL('recuperation.js',output),commonScript);
const originalStylesheets=['noel.css','univers.css','commerce.css','studio.css','boutique-noel.css','studio-home.css','atelier-avent.css','edition.css','ouverture.css'];
for (const name of originalStylesheets) {
  const css = await (await import('node:fs/promises')).readFile(new URL(name,work),'utf8');
  await writeFile(new URL(name,output),css);
}
await writeFile(new URL('recuperation-media.css',output),'.media-indisponible{display:grid;place-items:center;min-height:80px;padding:22px;border:1px dashed #7b4351;border-radius:12px;background:#28171f;color:#f5d6e0;text-align:center}');
for (const name of ['studio.js','noel.js','atelier-avent.js','commerce.js','mer-de-saint-malo.js','boutique-parcours.js']) {
  const script=await (await import('node:fs/promises')).readFile(new URL(name,work),'utf8');
  await writeFile(new URL(name,output),script);
}
// Build minimal truthfully labeled media and keep public original videos separately until uploaded.
await mkdir(new URL('media/',output), {recursive:true});
await writeFile(new URL('media/calendrier.json',output),JSON.stringify({photos:{},videos:{}},null,2));
const winterBanner = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="628" viewBox="0 0 1200 628"><defs><linearGradient id="b" x2="1" y2="1"><stop stop-color="#240c16"/><stop offset="1" stop-color="#08080b"/></linearGradient></defs><rect width="1200" height="628" fill="url(#b)"/><g fill="#ffb5c3"><circle cx="140" cy="90" r="5"/><circle cx="910" cy="110" r="5"/><circle cx="1050" cy="280" r="7"/><circle cx="225" cy="450" r="4"/><circle cx="800" cy="480" r="5"/></g><text x="600" y="215" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="35" text-anchor="middle" letter-spacing="9">IA OU PAS IA ?</text><text x="600" y="330" fill="#ff4055" font-family="serif" font-weight="900" font-size="96" text-anchor="middle">NOËL À THOFOU</text><text x="600" y="408" fill="#ffffff" font-family="sans-serif" font-size="40" text-anchor="middle">LES SEPT ÉTINCELLES</text><text x="600" y="480" fill="#deb4c1" font-family="sans-serif" font-size="25" text-anchor="middle">L\'IA et l\'imagination, à hauteur d\'humain.</text></svg>';
const logoSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="560" height="160" viewBox="0 0 560 160"><rect width="560" height="160" rx="18" fill="#0b090d"/><text x="280" y="101" font-family="sans-serif" font-size="62" font-weight="900" text-anchor="middle" fill="#ffffff">IA ou <tspan fill="#ed263e">PAS IA ?</tspan></text></svg>';
// Restaurer les medias publics d'origine depuis les segments controles par SHA-256.
// Les fichiers internes et la revelation du 24 decembre ne sont pas inclus.
const {execFileSync}=await import('node:child_process');
const {fileURLToPath}=await import('node:url');
async function restoreMediaArchive(prefix, count, sha256) {
  let payload='';
  for(let i=0;i<count;i++) {
    const partName=prefix+'-'+String(i).padStart(2,'0')+'.b64';
    payload+=await (await import('node:fs/promises')).readFile(new URL('b64/'+partName,work),'utf8');
  }
  const bytes=Buffer.from(payload,'base64');
  const digest=(await import('node:crypto')).createHash('sha256').update(bytes).digest('hex');
  if(digest!==sha256)throw Error('Archive media Work incorrecte: '+prefix);
  const tempfile=new URL(prefix+'.tar.gz',output);
  await writeFile(tempfile,bytes);
  execFileSync('tar',['-xzf',fileURLToPath(tempfile),'-C',fileURLToPath(output)],{stdio:'pipe'});
  await rm(tempfile,{force:true});
}
await restoreMediaArchive('core-images',6,'54bbdf0728cfac1002a17e475a427787b2f060fd3cff81bba13f1b1357a21ace');
await restoreMediaArchive('core-av',29,'ff71e1e19bb11fc19412b3f27e33360604398247a77de6a2353e725788ff48e8');

const banner64=await (await import('node:fs/promises')).readFile(new URL('b64/noel-thofou.webp.b64',work),'utf8');
const bannerBytes=Buffer.from(banner64,'base64');
const actualHash=(await import('node:crypto')).createHash('sha256').update(bannerBytes).digest('hex');
if(actualHash!=='b2453e08f8f3fda853929f66264f5524ca7aab3836a25392d4a821d318700bbc')throw Error('Le media Noel original est corrompu');
await writeFile(new URL('media/noel-thofou.webp',output),bannerBytes);
await writeFile(new URL('media/noel-thofou.svg',output),winterBanner);
await writeFile(new URL('media/logo.svg',output),logoSvg);
const figures=[
  ['atlas-compagnon','Atlas · Le compagnon bleu','atlas-compagnon'],
  ['chou-grognon','Chou Grognon · Le chou-fleur de Noël'],
  ['floconix','Floconix · Le bonhomme de neige','floconix-portrait'],
  ['gardien-etincelles','Le Gardien des Étincelles','gardien-etincelles'],
  ['lutin-etoile','Le Lutin Étoilé','lutin-etoile'],
  ['noel-noel','Noël-Noël · Le cousin du Père Noël','noel-noel'],
  ['pinky-paillette','Pinky Paillette · La Fée dorée','fee-doree'],
  ['pistache','Pistache · Le voyageur de Noël','pistache'],
  ['ren-bip','Ren’Bip · Le renne robot de Noël','ren-bip']
];
const textHtml = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
await mkdir(new URL('figurines/',output),{recursive:true});
for (const [slug,label] of figures) {
  const cleanLabel=textHtml(label);
  const isLocked=slug==='aurelune';
  const page='<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+cleanLabel+' | IA OU PAS IA</title><link rel="stylesheet" href="/recuperation.css"></head><body><header class="bar"><div class="wrap"><a class="logo" href="/">IA <em>OU PAS</em> IA ?</a><nav class="nav"><a href="/boutique.html">Boutique</a><a href="/avant-premieres.html">Les Sept Étincelles</a></nav></div></header><main class="wrap block"><p class="eyebrow">Créations de Noël · Lab 3D</p><h1>'+cleanLabel+'</h1><p>'+(isLocked?'Révélation prévue le 24 décembre. Aucune présentation anticipée.':'Figurine présentée dans le projet Les Sept Étincelles. Les photographies réelles, les caractéristiques et les conditions de vente doivent être vérifiées avant toute commande.')+'</p><p><a class="action" href="/boutique.html">Revenir à la boutique</a></p></main></body></html>';
  await writeFile(new URL('figurines/'+slug+'.html',output),page);
}

await restoreMediaArchive('figurines-public',1,'cf96a2031cf680d9a999df13da4584cd4c04922b7087a557a121885e740f1676');
for(const [slug] of figures) {
  const fname=new URL('figurines/'+slug+'.html',output);
  let page=await (await import('node:fs/promises')).readFile(fname,'utf8');
  page=page.replace(/<details>\s*<summary>Simulation de paiement<\/summary>[\s\S]*?<\/details>/gi,'');
  page=page.replace(/sous 48 h maximum après confirmation de la commande/gi,'selon le délai confirmé lors de la commande');
  page=page.replace(/href="\/test-paiement\.html[^"]*"/gi,'href="/boutique-achat.html"');
  await writeFile(fname,page);
}

const boutiquePath = new URL('boutique.html', output);
const boutique = await (await import('node:fs/promises')).readFile(boutiquePath, 'utf8');
const figurinesMarker = '<!-- FIGURINES_AVENT -->';
if (!boutique.includes(figurinesMarker)) throw Error('Emplacement des figurines absent de la boutique');
const figureCards = figures.map(([slug, label, photo]) => {
  const visual = photo
    ? `<img src="/media/atelier-avent/${photo}.webp" width="360" height="270" loading="lazy" decoding="async" alt="">`
    : '';
  return `<article class="boutique-figurine" data-figurine>
    ${visual}
    <div><h4>${textHtml(label)}</h4><a href="/figurines/${slug}.html">Voir la fiche<span class="boutique-sr"> · ${textHtml(label)}</span></a></div>
  </article>`;
}).join('\n');
await writeFile(boutiquePath, boutique.replace(figurinesMarker, figureCards));

// Chaque dossier interne ou brouillon reste exclu des fichiers publics.
for (const name of ['boutique-test.html','test-paiement.html','administration-medias.html','conditions-vente-projet.html','confidentialite-projet.html','boutique-preparation.html','atelier-notifications.html','commande-retrait.html','preparation-ouverture.html','preparation-livraison.html','retractation-projet.html','mentions-legales-projet.html']) {
  await rm(new URL(name,output),{force:true});
}

// Culture et citoyenneté : pages statiques sourcées, sans modifier les services existants.
const { buildEditorial } = await import('../editorial/site.mjs');
await buildEditorial(output);

// Les clips les plus volumineux sont stockés en morceaux dans le dépôt.
// Seuls les MP4 complets et vérifiés sont servis par Pages.
const { readFile: readPart } = await import('node:fs/promises');
const { createHash: checksum } = await import('node:crypto');
for (const [clip, parts, hash] of [
  ['hommage.mp4',3,'31d13d77ba7ba5fe9d6ddcd76a55450c3ebb866b4654c33f07cf8e9e3d4114b4'],
  ['micro.mp4',3,'2c4190dddb20ed5fc72bddcc519b3c44e0c1c9a531b2b46621088dee88e42304'],
  ['club-2027.mp4',3,'42113f1bbb57cee513871dc78ec169d0cc1c758c160145e77cf511e0fdd58ed9'],
  ['club.mp4',2,'f032ffafea536d70cc4cfe7a57040d8d4e862064f8e4094bee4bf136bfec1f1f'],
  ['voyage.mp4',2,'4b7fa8ccb773e06cd83f6b968ddac74117d6457e92db62393a4e362acd07fea2']
]) {
  const buffers = [];
  for (let n = 0; n < parts; n++) {
    buffers.push(await readPart(new URL('clips-2027/' + clip + '.0' + n, root)));
  }
  const bytes = Buffer.concat(buffers);
  if (checksum('sha256').update(bytes).digest('hex') !== hash) throw Error('Clip incomplet : ' + clip);
  const folder = clip === 'hommage.mp4' ? 'vague' : clip === 'micro.mp4' ? 'son' : 'minuit';
  await writeFile(new URL('public-media/' + folder + '/' + clip, output), bytes);
}
