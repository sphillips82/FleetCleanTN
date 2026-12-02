import { readFileSync } from 'node:fs';

const src = readFileSync('src/data/services.ts', 'utf8');
const slugs = ['mobile-fleet-washing', 'commercial-truck-washing', 'trailer-washing', 'bus-washing', 'recurring-fleet-washing', 'wastewater-reclaim'];

function field(block, name) {
  const re = new RegExp(name + ":\\s*'([^']*)'");
  const m = block.match(re);
  return m ? m[1] : null;
}

let failures = 0;
for (const slug of slugs) {
  const route = `/${slug}/`;
  const html = readFileSync(`dist${route}index.html`, 'utf8');
  const root = html.split('<div id="root">')[1]?.split('<script')[0] || '';
  const start = src.indexOf(`slug: '${slug}'`);
  const block = src.slice(start, src.indexOf('schemaDescription:', start) + 200);
  const h1 = field(block, 'h1');
  const title = field(block, 'title');
  const metaDesc = field(block, 'metaDescription');
  const firstFaq = (block.match(/question: '([^']*)'/) || [])[1];

  const relatedLinks = (root.match(/href="\/[a-z-]+\/"/g) || []).length;
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  const schemasOk = schemas.every((m) => {
    try { JSON.parse(m[1]); return true; } catch { return false; }
  });

  const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'");
  const decodedRoot = decode(root);
  const decodedHtml = decode(html);

  const checks = [
    ['nonempty root', root.length > 5000],
    ['unique H1', !!h1 && decodedRoot.includes(h1.slice(0, 40))],
    ['FAQs present', !!firstFaq && decodedRoot.includes(firstFaq.slice(0, 30))],
    ['unique title', !!title && html.includes(`<title>${title}</title>`)],
    ['canonical self', html.includes(`rel="canonical" href="https://fleetcleantn.com${route}"`)],
    ['meta desc', !!metaDesc && decodedHtml.includes(metaDesc.slice(0, 40))],
    ['Service schema', html.includes('"@type":"Service"')],
    ['BreadcrumbList schema', html.includes('"BreadcrumbList"')],
    ['all JSON-LD parses', schemas.length > 0 && schemasOk],
    ['phone CTA', root.includes('tel:+16292099274')],
    ['email', root.includes('sales@getfleetcleantn.com')],
    ['related links >= 2', relatedLinks >= 2],
  ];

  const fails = checks.filter(([, ok]) => !ok);
  if (fails.length) {
    failures++;
    console.log(`FAIL ${route}: ${fails.map(([n]) => n).join(', ')}`);
  } else {
    console.log(`PASS ${route} (root ${root.length} chars, ${schemas.length} JSON-LD block(s) valid)`);
  }
}

const home = readFileSync('dist/index.html', 'utf8');
const homeRoot = home.split('<div id="root">')[1]?.split('<script')[0] || '';
const homeChecks = [
  ['homepage nonempty', homeRoot.length > 30000],
  ['homepage H1', homeRoot.includes('Mobile Fleet Washing in')],
  ['homepage canonical', home.includes('rel="canonical" href="https://fleetcleantn.com/"')],
  ['GA4 tag', home.includes('G-ZWYVYT4261')],
  ['links to all 6 services', slugs.every((s) => home.includes(`/${s}/`))],
];
const homeFails = homeChecks.filter(([, ok]) => !ok);
if (homeFails.length) {
  failures++;
  console.log(`FAIL /: ${homeFails.map(([n]) => n).join(', ')}`);
} else {
  console.log(`PASS / (root ${homeRoot.length} chars, links to all 6 services)`);
}

process.exit(failures ? 1 : 0);
