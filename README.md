# Peter Feng Portfolio

A computer engineering portfolio built with Next.js and TypeScript. The static export runs on GitHub Pages or any static host.

## Run locally

```bash
npm install
npm run dev
npm run build
```

The production build writes to `out/`.

## Private page

Open `/private/` directly (under your repository prefix if using a project site).
The login screen uses a black and green code background with empty username and
password fields and a "Password length: 6" hint. There is one account,
`LUCY` (case insensitive), with no registration or saved login. Both credentials
are used to derive the encryption key; another username cannot unlock the payload
with the same password.
The page has no incoming navigation links and requests that search engines do
not index it. After unlocking, the page includes the Floating Flower Garden
animation and its supplied portrait, with replay, photo selection, and fullscreen
controls. Reloading or selecting **Lock page** locks it again and removes the
animation from the page.

Next to **Your photo**, **us : )** loads the supplied couple photo and **sweet tea**
loads the second supplied portrait. Each selection restarts the garden animation.
All three included images are embedded inside the encrypted payload. The login
screen fetches that payload from `/private/content.json` when submitted, so the
photos are not bundled into the initial login JavaScript. The JSON endpoint
contains ciphertext and public encryption parameters, never plaintext photos.

GitHub Pages serves files publicly. This page therefore ships an encrypted
payload and decrypts it in the browser using Web Crypto (PBKDF2-SHA-256 with
600,000 iterations and AES-256-GCM). The password and decrypted content are not
included in the published files or saved in browser storage. A short numeric
password provides limited protection; use server-side access control for
sensitive material. Unlisting and `noindex` do not make the URL secret.

To edit the private text, create `.private/content.json` locally (the entire
`.private/` folder is excluded from Git):

```json
{ "title": "Private page", "paragraphs": [] }
```

For embedded animations, add a `projects` array. Each project has a `title`,
`description`, and `htmlFile` relative to `.private/`. List image references in
`assets` with their exact HTML `path` and `mimeType`. For example:

```json
{
  "title": "Private page",
  "paragraphs": [],
  "projects": [{
    "title": "Floating Flower Garden",
    "description": "A heart-shaped garden that transforms into a portrait.",
    "htmlFile": "floating-flower-garden/index.html",
    "assets": [{ "path": "./assets/portrait.jpg", "mimeType": "image/jpeg" }]
  }]
}
```

The encrypt command embeds those images in the project HTML, then encrypts
everything together. Project HTML runs in a sandboxed iframe only after unlock.
The supplied flower garden retains the original source attribution and loads Three.js
from jsDelivr, so it needs an internet connection. Photo selection stays local
to the browser; it does not replace the included portrait for other visitors.

Then encrypt with the current password in PowerShell:

```powershell
$env:PRIVATE_PAGE_USERNAME = Read-Host 'Private page username'
$privatePageSecret = Read-Host 'Private page password' -AsSecureString
$env:PRIVATE_PAGE_PASSWORD = [System.Net.NetworkCredential]::new('', $privatePageSecret).Password
try { npm run private:encrypt }
finally { Remove-Item Env:PRIVATE_PAGE_PASSWORD, Env:PRIVATE_PAGE_USERNAME; $privatePageSecret.Dispose() }
npm run build
```

Commit `data/private-content.json` along with the page code. Deployment only
needs the encrypted payload, so no password is needed in GitHub Actions.
Keep unencrypted private photos, videos, and animation files out of `public/`
and the repository. Embed supported images through the project asset list above;
other media needs encrypted storage or an authenticated host. Ordinary public
media URLs would remain accessible directly. The PDF guide and ZIP preview
screenshots are not included in the published project.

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
