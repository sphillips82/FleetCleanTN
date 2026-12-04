import { createServer } from 'vite';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

// Routes to pre-render. Add future pages here (Phase 6+).
const routes = [
  '/',
  '/mobile-fleet-washing/',
  '/commercial-truck-washing/',
  '/trailer-washing/',
  '/bus-washing/',
  '/recurring-fleet-washing/',
  '/wastewater-reclaim/',
  '/commercial-van-washing/',
  '/service-areas/',
  '/nashville/',
  '/murfreesboro/',
  '/clarksville/',
  '/go',
];

const SITE = 'https://fleetcleantn.com';

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

function buildSchema(route, meta) {
  if (meta.type === 'service') {
    return [
      {
        '@type': 'Service',
        '@id': `${SITE}${route}#service`,
        'name': meta.navLabel,
        'description': meta.schemaDescription,
        'url': `${SITE}${route}`,
        'provider': { '@id': `${SITE}/#business` },
        'areaServed': [
          { '@type': 'City', 'name': 'Nashville', 'containedInPlace': { '@type': 'State', 'name': 'Tennessee' } },
          { '@type': 'State', 'name': 'Tennessee' },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE}${route}#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` },
          { '@type': 'ListItem', 'position': 2, 'name': meta.navLabel, 'item': `${SITE}${route}` },
        ],
      },
    ];
  }
  if (meta.type === 'location') {
    return [
      {
        '@type': 'Service',
        '@id': `${SITE}${route}#service`,
        'name': 'Mobile Fleet Washing',
        'description': meta.schemaDescription,
        'url': `${SITE}${route}`,
        'provider': { '@id': `${SITE}/#business` },
        'areaServed': [
          { '@type': 'City', 'name': meta.cityName, 'containedInPlace': { '@type': 'State', 'name': 'Tennessee' } },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE}${route}#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Service Areas', 'item': `${SITE}/service-areas/` },
          { '@type': 'ListItem', 'position': 3, 'name': `${meta.cityName}, TN`, 'item': `${SITE}${route}` },
        ],
      },
    ];
  }
  if (meta.type === 'hub') {
    return [
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE}${route}#breadcrumb`,
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': `${SITE}/` },
          { '@type': 'ListItem', 'position': 2, 'name': 'Service Areas', 'item': `${SITE}${route}` },
        ],
      },
    ];
  }
  return null;
}

function applyMeta(template, route, meta) {
  let t = template
    .replace(/<title>.*?<\/title>/, `<title>${meta.title}</title>`)
    .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${meta.metaDescription}" />`)
    .replace(/<meta name="title" content=".*?" \/>/, `<meta name="title" content="${meta.title}" />`)
    .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${SITE}${route}" />`)
    .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${meta.title}" />`)
    .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${meta.metaDescription}" />`)
    .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${SITE}${route}" />`)
    .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${meta.title}" />`)
    .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${meta.metaDescription}" />`)
    .replace(/<meta name="twitter:url" content=".*?" \/>/, `<meta name="twitter:url" content="${SITE}${route}" />`);

  const schema = buildSchema(route, meta);
  if (schema) {
    const scriptTag = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema })}</script>`;
    t = t.replace('</head>', `${scriptTag}</head>`);
  }
  return t;
}

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
  const { services } = await vite.ssrLoadModule('/src/data/services.ts');
  const { locations } = await vite.ssrLoadModule('/src/data/locations.ts');

  const baseTemplate = readFileSync(new URL('./dist/index.html', import.meta.url), 'utf8');
  if (!baseTemplate.includes('<div id="root"></div>')) {
    throw new Error('Root div not found in dist/index.html');
  }
  // The shared business and website graph stays on secondary pages; the homepage FAQ does not.
  const secondaryTemplate = baseTemplate.replace(
    /(<script type="application\/ld\+json">)([\s\S]*?)(<\/script>)/g,
    (script, open, json, close) => {
      const schema = JSON.parse(json);
      if (!schema['@graph']?.some((item) => item['@type'] === 'FAQPage')) return script;
      schema['@graph'] = schema['@graph'].filter((item) => item['@type'] !== 'FAQPage');
      return `${open}${JSON.stringify(schema)}${close}`;
    },
  );

  for (const route of routes) {
    const html = render(route);
    let template = (route === '/' ? baseTemplate : secondaryTemplate)
      .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    if (route === '/') {
      writeFileSync(new URL('./dist/index.html', import.meta.url), template);
      console.log('Pre-rendered / -> dist/index.html');
      continue;
    }

    if (route === '/go') {
      template = template
        .replace(/<meta name="robots" content="[^"]*" \/>/, '')
        .replace('</head>', '<meta name="robots" content="noindex, follow" /></head>');
      const goOut = new URL('./dist/go/index.html', import.meta.url);
      mkdirSync(dirname(goOut.pathname), { recursive: true });
      writeFileSync(goOut, template);
      console.log('Pre-rendered /go -> dist/go/index.html (noindex)');
      continue;
    } else {
      const service = services.find((s) => `/${s.slug}/` === route);
      const location = locations.find((l) => `/${l.slug}/` === route);
      if (service) {
        template = applyMeta(template, route, { ...service, type: 'service' });
      } else if (location) {
        template = applyMeta(template, route, { ...location, type: 'location' });
      } else if (route === '/service-areas/') {
        template = applyMeta(template, route, {
          type: 'hub',
          title: 'Fleet Washing Service Areas | Nashville & Middle Tennessee | Fleet Clean TN',
          metaDescription:
            'Fleet Clean TN service areas: mobile fleet washing in Nashville, Murfreesboro, Clarksville and surrounding Middle Tennessee communities. Free quote: (629) 209-9274.',
          schemaDescription: 'Mobile fleet washing service areas in Middle Tennessee.',
        });
      }
    }

    const outPath = new URL(`./dist${route}index.html`, import.meta.url);
    mkdirSync(dirname(outPath.pathname), { recursive: true });
    writeFileSync(outPath, template);
    console.log(`Pre-rendered ${route} -> dist${route}index.html`);
  }

  // 404 page for unknown URLs (hosting serves this with HTTP 404 status)
  {
    const html = render('/this-page-does-not-exist');
    let template = secondaryTemplate.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    template = template
      .replace(/<title>.*?<\/title>/, '<title>Page Not Found | Fleet Clean TN</title>')
      .replace(/<meta name="description" content=".*?" \/>/, '<meta name="description" content="The requested page could not be found." />')
      .replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />')
      .replace(/<link rel="canonical" href=".*?" \/>/, '');
    const outPath = new URL('./dist/404.html', import.meta.url);
    writeFileSync(outPath, template);
    console.log('Pre-rendered 404 -> dist/404.html');
  }
} finally {
  await vite.close();
}
