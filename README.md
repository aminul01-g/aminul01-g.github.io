# aminul01-g.github.io

Personal portfolio of **Aminul Islam Bhuiyan**, applied AI engineer. Live at
[aminul01-g.github.io](https://aminul01-g.github.io).

The site is a static Astro build with no client framework, no analytics and no
runtime third-party scripts. It exists to make a small body of work easy to inspect:
six case studies, an experience record, two engineering notes and a CV.

---

## Stack

- **Astro 7** static output, directory format, clean trailing-slash URLs.
- **Plain CSS** with design tokens; no UI framework.
- **Self-hosted fonts** (Instrument Serif, Inter, JetBrains Mono), preloaded.
- **Astro Assets** for responsive image output.
- **Playwright + axe-core** for end-to-end and accessibility checks.
- **GitHub Pages** for deployment via GitHub Actions.

---

## Commands

```bash
npm install
npm run dev          # http://localhost:4321
npm run check        # Astro + TypeScript diagnostics
npm run build        # static output in dist/
npm run preview      # preview the production build
npm run test:links   # internal links, ids and metadata in dist/
npm run test:e2e     # Playwright on desktop and mobile viewports
npm test             # check + build + link checks
```

The CV is generated from LaTeX source rather than edited as a PDF:

```bash
cd resume
pdflatex -interaction=nonstopmode -halt-on-error cv.tex
cp cv.pdf ../public/resume.pdf
```

---

## Structure

```text
src/
  assets/images/       # source images processed by Astro
  components/          # SEO, header, footer, project card, schematic cover
  data/                # profile, projects, experience, writing metadata
  layouts/             # Base shell and article layout
  pages/
    index.astro
    work/index.astro
    work/[slug].astro
    experience.astro
    about.astro
    writing/index.astro
    writing/*.astro
    contact.astro
    accessibility.astro
    404.astro
  styles/global.css
public/
  fonts/               # self-hosted WOFF2 subsets
  images/              # static images not processed by Astro
  favicon.svg
  og-card.png
  resume.pdf
resume/cv.tex
scripts/check-links.mjs
tests/e2e/site.spec.ts
```

Case-study content lives in `src/data/projects.ts`; the page template in
`src/pages/work/[slug].astro` renders it. There is no CMS and no hidden database.

---

## Content integrity

This site follows one rule: a claim must be traceable to a repository, a test, a
verification page or an employer record.

- Project metrics are included only when the corresponding repository contains the
  measurement. The CareerLens hit rate comes from the project's own evaluation on 26
  labelled profiles; the RAG case study states that no retrieval benchmark has been
  published.
- Hackathon participation is described as a build, not a win.
- The five credentials are separated into four with public verification links and one
  institutional completion.
- The CV is rebuilt from this same evidence. Unsupported metrics from an earlier
  version were removed rather than reworded.
- No phone number is published. The contact form posts to Formspree; there are no
  analytics or advertising scripts.

If a claim needs to change, change the data or the repository evidence first, then the
page.

---

## Testing and accessibility

- `astro check` covers TypeScript and Astro diagnostics.
- `scripts/check-links.mjs` verifies every internal `href`, `src` and `srcset`, checks
  for duplicate ids and requires a title, description and canonical URL on each page.
- Playwright runs on desktop Chromium and a Pixel 7 viewport: navigation, filtering,
  theme persistence, the mobile menu, the mocked contact form, the PDF response and
  overflow at 320/390/768/1440px.
- axe-core scans the home, work index, a case study and the contact page against WCAG
  2.0/2.1/2.2 A and AA rules, in both light and dark themes.
- Motion is limited to short hover and theme transitions and is disabled under
  `prefers-reduced-motion`.

---

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds `dist/` and
publishes it with GitHub Pages. Pull requests run `.github/workflows/ci.yml`. The site
uses no base path because it is served from the repository root at
`https://aminul01-g.github.io`.

`public/robots.txt` points at the generated sitemap index. Per-page metadata, Open
Graph tags and JSON-LD are generated at build time.

---

## License

Code is available under the MIT License (see `LICENSE`). Written content, images and
the CV are © Aminul Islam Bhuiyan and may not be republished without permission.
