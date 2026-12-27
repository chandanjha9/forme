import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { marked } from 'marked';
import { parse } from 'yaml';

/** Compiles `content/**\/*.md` to `{ meta, html }` at build time, so no Markdown parser ships to the browser. */
function markdown(): Plugin {
  return {
    name: 'content-markdown',
    enforce: 'pre',
    async transform(source, id) {
      if (!id.endsWith('.md')) return null;
      const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/.exec(source);
      if (!match) this.error(`${id} needs a frontmatter block between two "---" lines`);
      const meta = parse(match[1]!);
      const html = await marked.parse(match[2]!);
      return {
        code: `export const meta = ${JSON.stringify(meta)};\nexport const html = ${JSON.stringify(html)};`,
        map: null,
        moduleType: 'js',
      };
    },
  };
}

export default defineConfig({
  // Set BASE_PATH=/repo-name/ when hosting under a sub-path (GitHub project pages).
  base: process.env.BASE_PATH ?? '/',
  plugins: [markdown(), react()],
});
