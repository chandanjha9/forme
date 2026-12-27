import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';
import { pageMeta } from './routes';

export { routes } from './routes';

const escape = (text: string) =>
  text.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export function render(route: string) {
  const basename = import.meta.env.BASE_URL.replace(/\/$/, '');
  const title = escape(pageMeta(route).title);
  const description = escape(pageMeta(route).description);
  return {
    head: [
      `<title>${title}</title>`,
      `<meta name="description" content="${description}" />`,
      `<meta property="og:title" content="${title}" />`,
      `<meta property="og:description" content="${description}" />`,
    ].join('\n    '),
    html: renderToString(
      <StrictMode>
        <StaticRouter basename={basename} location={basename + route}>
          <App />
        </StaticRouter>
      </StrictMode>,
    ),
  };
}
