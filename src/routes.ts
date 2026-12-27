import { site } from '../content/site';
import { posts, projects } from './content';

export const navigation = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/writing', label: 'Writing' },
  { to: '/contact', label: 'Contact' },
];

interface PageMeta {
  title: string;
  description: string;
}

const pages: Record<string, PageMeta> = {
  '/': { title: `${site.name}, ${site.role.toLowerCase()}`, description: site.description },
  '/about': { title: `About | ${site.name}`, description: `About ${site.name}: background, skills and resume.` },
  '/projects': { title: `Projects | ${site.name}`, description: `Selected projects by ${site.name}.` },
  '/writing': { title: `Writing | ${site.name}`, description: `Articles by ${site.name}.` },
  '/contact': { title: `Contact | ${site.name}`, description: `Get in touch with ${site.name}.` },
  ...Object.fromEntries(
    projects.map((p) => [`/projects/${p.slug}`, { title: `${p.meta.title} | ${site.name}`, description: p.meta.summary }]),
  ),
  ...Object.fromEntries(
    posts.map((p) => [`/writing/${p.slug}`, { title: `${p.meta.title} | ${site.name}`, description: p.meta.description }]),
  ),
};

/** Every path that gets its own static HTML file. */
export const routes = Object.keys(pages);

export const normalisePath = (pathname: string) => pathname.replace(/\/+$/, '') || '/';

export function pageMeta(pathname: string): PageMeta {
  return pages[normalisePath(pathname)] ?? { title: `Page not found | ${site.name}`, description: site.description };
}
