import { readFileSync } from 'node:fs';

const src = readFileSync('src/data/services.ts', 'utf8');
const locSrc = readFileSync('src/data/locations.ts', 'utf8');
const serviceSlugs = ['mobile-fleet-washing', 'commercial-truck-washing', 'trailer-washing', 'bus-washing', 'recurring-fleet-washing', 'wastewater-reclaim', 'commercial-van-washing'];
const locationSlugs = ['nashville', 'murfreesboro', 'clarksville'];

function field(block, name) {
  const re = new RegExp(name + ":\\s*'([^']*)'");
  const m = block.match(re);
  return m ? m[1] : null;
}

let failures = 0;
function report(route, checks, rootLen, schemaCount) {
  const fails = checks.filter(([, ok]) => !ok);
  if (fails.length) {
    failures++;
    console.log('FAIL ' + route + ': ' + fails.map(([n]) => n).join(', '));
  } else {
    console.log('PASS ' + route + ' (root ' + rootLen + ' chars, ' + schemaCount + ' JSON-LD valid)');
  }
}

for (const slug of serviceSlugs) {
  const route = '/' + slug + '/';
  const html = readFileSync('dist' + route + 'index.html', 'utf8');
  const root = html.split('<div id="root">')[1]?.split('<script')[0] || '';
  const start = src.indexOf("slug: '" + slug + "'");
  const block = src.slice(start, src.indexOf('schemaDescription:', start) + 200);
  const h1 = field(block, 'h1');
  const title = field(block, 'title');
  const metaDesc = field(block, 'metaDescription');
  const firstFaq = (block.match(/question: '([^']*)'/) || [])[1];
  const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'");
  const decodedRoot = decode(root);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const schemasOk = schemas.every((m) => { try { JSON.parse(m[1]); return true; } catch { return false; } });
  const checks = [
    ['nonempty root', root.length > 5000],
    ['unique H1', !!h1 && decodedRoot.includes(h1.slice(0, 40))],
    ['FAQs present', !!firstFaq && decodedRoot.includes(firstFaq.slice(0, 30))],
    ['unique title', !!title && html.includes('<title>' + title + '</title>')],
    ['canonical self', html.includes('rel="canonical" href="https://fleetcleantn.com' + route + '"')],
    ['meta desc', !!metaDesc && decodedHtml(html).includes(metaDesc.slice(0, 40))],
    ['Service schema', html.includes('"@type":"Service"')],
    ['BreadcrumbList schema', html.includes('"BreadcrumbList"')],
    ['JSON-LD parses', schemas.length > 0 && schemasOk],
    ['phone CTA', root.includes('tel:+16292099274')],
    ['quote CTA', root.includes('href="/#contact"')],
    ['email', root.includes('sales@getfleetcleantn.com')],
    ['related links >= 2', (root.match(/href="\/[a-z-]+\/"/g) || []).length >= 2],
  ];
  report(route, checks, root.length, schemas.length);
}

function decodedHtml(s) { return s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'"); }

for (const slug of locationSlugs) {
  const route = '/' + slug + '/';
  const html = readFileSync('dist' + route + 'index.html', 'utf8');
  const root = html.split('<div id="root">')[1]?.split('<script')[0] || '';
  const start = locSrc.indexOf("slug: '" + slug + "'");
  const block = locSrc.slice(start, locSrc.indexOf('schemaDescription:', start) + 200);
  const h1 = field(block, 'h1');
  const title = field(block, 'title');
  const metaDesc = field(block, 'metaDescription');
  const firstFaq = (block.match(/question: '([^']*)'/) || [])[1];
  const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'");
  const decodedRoot = decode(root);
  const decoded = decodedHtml(html);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const schemasOk = schemas.every((m) => { try { JSON.parse(m[1]); return true; } catch { return false; } });
  const checks = [
    ['nonempty root', root.length > 5000],
    ['unique H1', !!h1 && decodedRoot.includes(h1.slice(0, 40))],
    ['FAQs present', !!firstFaq && decodedRoot.includes(firstFaq.slice(0, 30))],
    ['unique title', !!title && html.includes('<title>' + title + '</title>')],
    ['canonical self', html.includes('rel="canonical" href="https://fleetcleantn.com' + route + '"')],
    ['meta desc', !!metaDesc && decoded.includes(metaDesc.slice(0, 40))],
    ['BreadcrumbList schema', html.includes('"BreadcrumbList"')],
    ['JSON-LD parses', schemas.length > 0 && schemasOk],
    ['phone CTA', root.includes('tel:+16292099274')],
    ['quote CTA', root.includes('href="/#contact"')],
    ['email', root.includes('sales@getfleetcleantn.com')],
    ['links to services', (root.match(/href="\/[a-z-]+\/"/g) || []).length >= 3],
    ['links to other locations', (root.match(/href="\/(nashville|murfreesboro|clarksville|service-areas)\//g) || []).length >= 2],
  ];
  report(route, checks, root.length, schemas.length);
}

const hub = readFileSync('dist/service-areas/index.html', 'utf8');
const hubRoot = hub.split('<div id="root">')[1]?.split('<script')[0] || '';
const hubSchemas = [...hub.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
report('/service-areas/', [
  ['nonempty root', hubRoot.length > 3000],
  ['H1', hubRoot.includes('Fleet Washing Service Areas')],
  ['links all 3 locations', locationSlugs.every((s) => hub.includes('/' + s + '/'))],
  ['canonical', hub.includes('rel="canonical" href="https://fleetcleantn.com/service-areas/"')],
  ['phone CTA', hubRoot.includes('tel:+16292099274')],
  ['quote CTA', hubRoot.includes('href="/#contact"')],
  ['JSON-LD parses', hubSchemas.length > 0 && hubSchemas.every((m) => { try { JSON.parse(m[1]); return true; } catch { return false; } })],
], hubRoot.length, hubSchemas.length);

const go = readFileSync('dist/go/index.html', 'utf8');
const goRobots = go.match(/<meta name="robots"[^>]*>/g) || [];
report('/go', [
  ['outreach page rendered', go.includes('Choose your cleaning service below')],
  ['single noindex', goRobots.length === 1 && goRobots[0].includes('noindex')],
], 0, 0);

const home = readFileSync('dist/index.html', 'utf8');
const homeRoot = home.split('<div id="root">')[1]?.split('<script')[0] || '';
report('/', [
  ['homepage nonempty', homeRoot.length > 30000],
  ['homepage H1', homeRoot.includes('Mobile Fleet Washing in')],
  ['homepage canonical', home.includes('rel="canonical" href="https://fleetcleantn.com/"')],
  ['GA4 tag', home.includes('G-ZWYVYT4261')],
  ['quote form rendered', homeRoot.includes('id="contact"') && homeRoot.includes('<form')],
  ['links all 7 services', serviceSlugs.every((s) => home.includes('/' + s + '/'))],
  ['links service areas', home.includes('/service-areas/')],
], homeRoot.length, 0);

const sm = readFileSync('dist/sitemap.xml', 'utf8');
const urls = [...sm.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const expected = ['/', ...serviceSlugs.map((s) => '/' + s + '/'), '/service-areas/', ...locationSlugs.map((s) => '/' + s + '/')];
const smChecks = [
  ['12 URLs', urls.length === 12],
  ['no duplicates', new Set(urls).size === urls.length],
  ['all expected', expected.every((r) => urls.includes('https://fleetcleantn.com' + r))],
  ['/go excluded', !urls.some((u) => u.includes('/go'))],
];
if (smChecks.every(([, ok]) => ok)) console.log('PASS sitemap (' + urls.length + ' URLs)');
else { failures++; console.log('FAIL sitemap: ' + smChecks.filter(([, ok]) => !ok).map(([n]) => n).join(', ')); }

const notFound = readFileSync('dist/404.html', 'utf8');
const notFoundRobots = notFound.match(/<meta name="robots"[^>]*>/g) || [];
const redirectRules = readFileSync('dist/_redirects', 'utf8').trim().split('\n')
  .map((line) => line.trim()).filter((line) => line && !line.startsWith('#'));
report('404.html', [
  ['custom error page rendered', notFound.includes('>Page Not Found</h1>')],
  ['single noindex directive', notFoundRobots.length === 1 && notFoundRobots[0].includes('noindex')],
  ['www redirect before fallback', redirectRules[0]?.includes('https://www.fleetcleantn.com/*')],
  ['404 fallback last', redirectRules.at(-1) === '/* /404.html 404'],
], notFound.length, 0);

const hasFaqSchema = (html) => /"@type"\s*:\s*"FAQPage"/.test(html);
const secondaryPages = expected.slice(1).map((route) => ({
  route, html: readFileSync(`dist${route}index.html`, 'utf8'),
}));
report('page-specific metadata', [
  ['FAQ schema only on the homepage', hasFaqSchema(home) &&
    ![...secondaryPages.map(({ html }) => html), go, notFound].some(hasFaqSchema)],
  ['secondary social URLs match their canonical routes', secondaryPages.every(({ route, html }) =>
    html.includes(`name="twitter:url" content="https://fleetcleantn.com${route}"`) &&
    html.includes(`property="og:url" content="https://fleetcleantn.com${route}"`))],
], 0, 0);

process.exit(failures ? 1 : 0);
