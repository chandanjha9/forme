import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import { App } from './App';
import { normalisePath } from './routes';
import './styles/global.css';

const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter basename={basename}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Hydrate only when the host served the HTML prerendered for this exact path.
// In development, and on the 404 page, render from scratch.
if (root.dataset.route === normalisePath(location.pathname.slice(basename.length))) hydrateRoot(root, app);
else createRoot(root).render(app);
