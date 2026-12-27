# Portfolio

A static portfolio site built with React, TypeScript, CSS Modules and Motion (formerly Framer Motion).

```sh
npm install
npm run dev
```

## Make it yours

All names, projects, articles and images here are placeholders.

| What | Where |
| --- | --- |
| Name, headline, bio, skills, email, social links | `content/site.ts` |
| Projects | one Markdown file each in `content/projects/` |
| Articles | one Markdown file each in `content/writing/` |
| Headshot and portrait | `images-src/headshot.*` and `images-src/portrait.*` |
| Project screenshots | `images-src/projects/` |
| Resume | `public/resume.pdf` |
| Colours, type and spacing | top of `src/styles/global.css` |

The file name of a project or article becomes its URL. After adding or changing an image, run
`npm run images`, which creates the resized files and the blurred placeholders. Commit the result.

### Contact form

A static site can't receive a form by itself. Set `formEndpoint` in `content/site.ts` to a URL that
accepts a JSON POST, such as a [Formspree](https://formspree.io) form. Until then, the form opens a
pre-filled email in the visitor's mail app.

### Folke

Headings ask for a font called Folke first and fall back to Newsreader. If you have a licence for
Folke, put the file in `public/` and add an `@font-face` rule for it in `src/styles/global.css`.

## Deploy

`npm run build` writes a separate HTML file for every page to `dist/`. `npm run preview` serves it locally.

- **Netlify:** import the repository. `netlify.toml` has the settings.
- **Vercel:** import the repository and keep the detected Vite settings.
- **GitHub Pages:** in the repository settings, set Pages to deploy from GitHub Actions, then run the
  "Deploy to GitHub Pages" workflow. It sets the sub-path for you. To build for a sub-path by hand,
  use `BASE_PATH=/repo-name/ npm run build`.
