// P1 - Read-only smoke test of the existing Cloudflare Pages deployment.
// Does not send personal data, create orders or call Stripe.
const origin = new URL(process.argv[2] || 'https://99ff5d19.site-ct9.pages.dev/');
if (origin.protocol !== 'https:' ||
    !/^(?:[a-z0-9-]+\.)?site-ct9\.pages\.dev$/.test(origin.hostname) ||
    origin.username || origin.password || origin.port) {
  throw new Error('Expected the verified IA OU PAS IA Cloudflare Pages hostname.');
}
const deadlineMs = 20000;
async function get(path, type = 'text') {
  const url = new URL(path, origin);
  const response = await fetch(url, {
    method: 'GET',
    redirect: 'follow',
    signal: AbortSignal.timeout(deadlineMs),
    headers: { 'accept': type === 'json' ? 'application/json' : 'text/html, application/xml, */*' }
  });
  if (!response.ok) throw new Error(path + ' returned HTTP ' + response.status);
  console.log('HTTP ' + response.status + ' ' + path + ' -> ' + response.url);
  return type === 'json' ? response.json() : response.text();
}
try {
  const home = await get('/');
  if (!home.includes('id="xp-accueil"')) throw new Error('Unexpected public homepage content');
  const catalogueHtml = await get('/catalogue.html');
  if (!catalogueHtml.includes('catalogue')) throw new Error('Catalogue content missing');
  await get('/boutique.html');
  await get('/retractation.html');
  const sitemap = await get('/sitemap.xml');
  if (!sitemap.includes('<urlset') || !sitemap.includes('/catalogue.html')) {
    throw new Error('Sitemap incomplete');
  }
  const health = await get('/api/health', 'json');
  if (health.ok !== true || health.hosting !== 'Cloudflare Pages') {
    throw new Error('Cloudflare health API is not active');
  }
  const state = await get('/api/catalogue-state', 'json');
  if (state.checkoutEnabled !== false || !Array.isArray(state.availableSkus) ||
      state.availableSkus.length !== 0) {
    throw new Error('Checkout is unexpectedly enabled; halt launch and investigate');
  }
  const withdrawal = await get('/api/retractation', 'json');
  if (typeof withdrawal.available !== 'boolean') {
    throw new Error('Withdrawal availability contract invalid');
  }
  console.log('P1_CLOUDFLARE_SMOKE_OK', JSON.stringify({
    checkout: health.checkout,
    withdrawal: health.withdrawal,
    checkoutEnabled: state.checkoutEnabled,
    withdrawalAvailable: withdrawal.available,
    note: 'Read-only smoke test: no payment, no submission, no database write'
  }));
} catch (error) {
  console.error('P1_CLOUDFLARE_SMOKE_FAIL:', error.message);
  process.exitCode = 1;
}
