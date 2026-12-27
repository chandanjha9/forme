export interface Screenshot {
  image: string;
  alt: string;
  caption: string;
}

export interface ProjectMeta {
  title: string;
  summary: string;
  client: string;
  year: number;
  /** Position in the grid, lowest first. */
  order: number;
  tech: string[];
  url: string;
  /** The first screenshot doubles as the grid thumbnail. */
  screenshots: [Screenshot, ...Screenshot[]];
}

export interface PostMeta {
  title: string;
  description: string;
  /** YYYY-MM-DD, quoted in the frontmatter. */
  date: string;
  tags: string[];
}

export interface Entry<Meta> {
  slug: string;
  meta: Meta;
  html: string;
}

function collect<Meta>(modules: Record<string, unknown>): Entry<Meta>[] {
  return Object.entries(modules).map(([file, module]) => ({
    slug: file.split('/').pop()!.replace(/\.md$/, ''),
    ...(module as { meta: Meta; html: string }),
  }));
}

export const projects = collect<ProjectMeta>(
  import.meta.glob('../content/projects/*.md', { eager: true }),
).sort((a, b) => a.meta.order - b.meta.order);

export const posts = collect<PostMeta>(
  import.meta.glob('../content/writing/*.md', { eager: true }),
).sort((a, b) => b.meta.date.localeCompare(a.meta.date));

/** Every technology used by a project, most common first. */
export const allTech = (() => {
  const counts = new Map<string, number>();
  for (const tech of projects.flatMap((p) => p.meta.tech)) counts.set(tech, (counts.get(tech) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([tech]) => tech);
})();

export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
