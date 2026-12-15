# Peter Feng Portfolio

A computer engineering portfolio built with Next.js and TypeScript. The static export runs on GitHub Pages or any static host.

## Run locally

```bash
npm install
npm run dev
npm run build
```

The production build writes to `out/`.

## Editing the portfolio

- `data/bio.ts` contains the profile, research experience, and education.
- `data/site.ts` contains contact links and skills.
- `data/projects.ts` defines the project index and each project's write-up. Set `featured: true` to include a project on the home page.
- Replace `public/profile/avatar.jpg` to update the portrait and `public/peter-feng-resume.pdf` to update the résumé.
- To add project media, place a file at `public/projects/<slug>/<file>` using a filename from that project's `media` entries. Add YouTube clips to the project's `videos` entries, with an optional start time in seconds. The slides appear in the project write-up and in a compact gallery if the project is featured under Selected Projects.

## Deploying to GitHub Pages

A workflow is already committed at `.github/workflows/deploy.yml`. Every push to
`main` builds the site and publishes it. You only need to do the setup once.

### Option A — user site at `https://peterfee.github.io/` (recommended)

Name the repo **exactly** `PETERFEE.github.io`. No config changes needed.

```bash
cd C:\Users\fengh\Desktop\Profolio
git init
git add .
git commit -m "Portfolio site"
git branch -M main
git remote add origin https://github.com/PETERFEE/PETERFEE.github.io.git
git push -u origin main
```

### Option B — project site at `https://peterfee.github.io/portfolio/`

Name the repo anything (e.g. `portfolio`), then **uncomment the two `env` lines**
in `.github/workflows/deploy.yml` and set the value to `/<your-repo-name>`.
Without this every stylesheet and script 404s, because Pages serves the site from
a subpath that Next.js doesn't know about.

```bash
git remote add origin https://github.com/PETERFEE/portfolio.git
```

### Then, once, in the browser

Repo → **Settings** → **Pages** → **Source: GitHub Actions**.

That last step is not optional and is the most common reason a first deploy shows
a 404 — Pages defaults to branch serving, which ignores the workflow entirely.
Watch the run under the **Actions** tab; the live URL appears on the deploy job
when it finishes (usually 1–2 minutes).

### Why the two extra files

- **`public/.nojekyll`** — Pages runs Jekyll on branch-served sites, and Jekyll
  silently deletes any directory starting with an underscore. Next.js puts every
  script and stylesheet in `_next/`, so without this the site loads as unstyled
  HTML. The Actions deploy above skips Jekyll anyway, but this keeps branch
  serving working as a fallback.
- **`basePath` / `assetPrefix` in `next.config.mjs`** — read from
  `NEXT_PUBLIC_BASE_PATH`, empty by default. This is what Option B sets.

### Other hosts

**Vercel** — import the repo and accept the defaults; it detects Next.js and
ignores the export config. **Netlify** — build command `npm run build`, publish
directory `out`.

---
