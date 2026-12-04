import { StrictMode } from 'react';
import { hydrateRoot, createRoot } from 'react-dom/client';
import { BrowserRouter, useLocation } from 'react-router';
import { useEffect } from 'react';
import App from './App.tsx';
import './index.css';

// Scrolls to the #hash in the URL after hydration (e.g. /#contact from a service page)
function HashScroller() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    // React Router renders the new route synchronously; wait a frame for the element to exist
    requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' });
    });
  }, [pathname, hash]);
  return null;
}

const root = document.getElementById('root')!;

// Hydrate pre-rendered markup in production; render fresh in dev (no pre-rendered content)
const tree = (
  <StrictMode>
    <BrowserRouter>
      <HashScroller />
      <App />
    </BrowserRouter>
  </StrictMode>
);

if (root.hasChildNodes()) {
  hydrateRoot(root, tree);
} else {
  createRoot(root).render(tree);
}
