import { createServer } from 'vite';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

// Routes to pre-render. Add future pages here (e.g. city pages in Phase 5).
const routes = ['/', '/mobile-fleet-washing/', '/commercial-truck-washing/', '/trailer-washing/', '/bus-washing/', '/recurring-fleet-washing/', '/wastewater-reclaim/', '/go'];

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');
  const { services } = await vite.ssrLoadModule('/src/data/services.ts');

  const baseTemplate = readFileSync(new URL('./dist/index.html', import.meta.url), 'utf8');
  if (!baseTemplate.includes('<div id="root"></div>')) {
    throw new Error('Root div not found in dist/index.html');
  }

  for (const route of routes) {
    const html = render(route);
    let template = baseTemplate.replace('<div id="root"></div>', `<div id="root">${html}</div>`);

    const service = services.find((s) => `/${s.slug}/` === route);
    if (service) {
      const schema = [
        {
          '@type': 'Service',
          '@id': `https://fleetcleantn.com${route}#service`,
          'name': service.navLabel,
          'description': service.schemaDescription,
          'url': `https://fleetcleantn.com${route}`,
          'provider': { '@id': 'https://fleetcleantn.com/#business' },
          'areaServed': [
            { '@type': 'City', 'name': 'Nashville', 'containedInPlace': { '@type': 'State', 'name': 'Tennessee' } },
            { '@type': 'State', 'name': 'Tennessee' },
          ],
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `https://fleetcleantn.com${route}#breadcrumb`,
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://fleetcleantn.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': service.navLabel, 'item': `https://fleetcleantn.com${route}` },
          ],
        },
      ];

      const scriptTag = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': schema })}</script>`;
      template = template.replace('</head>', `${scriptTag}</head>`);

      template = template
        .replace(/<title>.*?<\/title>/, `<title>${service.title}</title>`)
        .replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${service.metaDescription}" />`)
        .replace(/<meta name="title" content=".*?" \/>/, `<meta name="title" content="${service.title}" />`)
        .replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="https://fleetcleantn.com${route}" />`)
        .replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${service.title}" />`)
        .replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${service.metaDescription}" />`)
        .replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="https://fleetcleantn.com${route}" />`)
        .replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${service.title}" />`)
        .replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${service.metaDescription}" />`);
    }

    if (route === '/') {
      writeFileSync(new URL('./dist/index.html', import.meta.url), template);
      console.log('Pre-rendered / -> dist/index.html');
    } else if (route === '/go') {
      template = template
        .replace(/<meta name="robots" content="[^"]*" \/>/, '')
        .replace('</head>', '<meta name="robots" content="noindex, follow" /></head>');
      const outPath = new URL('./dist/go/index.html', import.meta.url);
      mkdirSync(dirname(outPath.pathname), { recursive: true });
      writeFileSync(outPath, template);
      console.log('Pre-rendered /go -> dist/go/index.html (noindex)');
    } else {
      const outPath = new URL(`./dist${route}index.html`, import.meta.url);
      mkdirSync(dirname(outPath.pathname), { recursive: true });
      writeFileSync(outPath, template);
      console.log(`Pre-rendered ${route} -> dist${route}index.html`);
    }
  }
} finally {
  await vite.close();
}
