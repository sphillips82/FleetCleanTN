import { createServer } from 'vite';
import { readFileSync, writeFileSync } from 'node:fs';

// Routes to pre-render. Add future service pages here (e.g. '/services/house-washing').
const routes = ['/'];

const vite = await createServer({
  server: { middlewareMode: true },
  appType: 'custom',
  logLevel: 'error',
});

try {
  const { render } = await vite.ssrLoadModule('/src/entry-server.tsx');

  for (const route of routes) {
    const html = render(route);
    const templatePath = new URL('./dist/index.html', import.meta.url);
    let template = readFileSync(templatePath, 'utf8');
    if (!template.includes('<div id="root"></div>')) {
      throw new Error('Root div not found in dist/index.html');
    }
    template = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    writeFileSync(templatePath, template);
    console.log(`Pre-rendered ${route}`);
  }
} finally {
  await vite.close();
}
