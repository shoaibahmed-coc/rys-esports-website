# RYS Esports Club — Official Website

Static site (HTML + CSS + vanilla JS, no build step, no dependencies) ready for **GitHub Pages**.
Separate public repository — it does **not** contain any application source code or secrets.

## Pages & features

| Area | Details |
|---|---|
| Home | Hero with official emblem, live stats, featured tournaments, categories, about summary |
| About | Organization intro, mission, vision, community (no invented history/awards) |
| Tournaments | All categories with status filters: Free Fire, **eFootball**, **Golden Rule** |
| eFootball / Golden Rule | Dedicated views per category |
| Results | Completed tournaments list |
| Leaderboard | Top players (public API, no private data) |
| Download | APK size/version/SHA-256 box + 4-step install guide; release info editable in `index.html` (`window.RYS_RELEASE`) |
| Contact | Support email, hours, website — from `/api/settings` |
| Theme | Light (white + gold), Dark (black + gold), System — persisted |
| Language | English / বাংলা toggle — persisted, device language on first visit |
| SEO | title/description, Open Graph, Twitter card, canonical, JSON-LD, favicon, `sitemap.xml`, `robots.txt` |

## Live API integration (public endpoints only)

`assets/js/app.js` calls only public endpoints and falls back gracefully when offline:

- `GET /api/tournaments/categories`
- `GET /api/tournaments?limit=50&sort=soon`
- `GET /api/leaderboard?period=alltime&limit=10`
- `GET /api/settings`

If the API is unreachable (Render free tier sleeps), the site shows a notice and still renders.
No admin endpoint, token, credential or private player data is ever requested.

## Local preview

```bash
cd rys-esports-website
python -m http.server 8080
# open http://localhost:8080
```

## Publish to GitHub Pages (when approved)

1. Create a new public repository, e.g. `rys-esports-website`.
2. Push the contents of this folder to its `main` branch:
   ```bash
   cd rys-esports-website
   git init -b main
   git add .
   git commit -m "RYS Esports Club official website"
   git remote add origin https://github.com/<you>/rys-esports-website.git
   git push -u origin main
   ```
3. Repository → **Settings → Pages → Build and deployment → GitHub Actions**.
   The included workflow (`.github/workflows/pages.yml`) publishes on every push.
4. Site URL: `https://<you>.github.io/rys-esports-website/`
5. After the first deploy, update the canonical/OG URLs in `index.html` and `sitemap.xml`
   if the final URL differs.

## Google Search Console

1. Open <https://search.google.com/search-console> → **Add property** → URL prefix:
   `https://<you>.github.io/rys-esports-website/`
2. Verify with the **HTML file** method: download the verification file, put it in this folder's root,
   commit and push (it will be deployed with the site).
3. **Sitemaps → Add** `sitemap.xml`.
4. Use **URL Inspection → Request indexing** for the home page.
   Indexing is not instant; check again in a few days.

## Release metadata (Download page)

Edit `window.RYS_RELEASE` in `index.html`:

```js
window.RYS_RELEASE = {
  versionName: '1.4.2', versionCode: 8, size: '57 MB',
  apkUrl: 'https://github.com/.../rys-esports-club-1.4.2-production-signed.apk',
  sha256: '<sha256 of the APK>'
};
```

Leave `apkUrl` empty to show the "next stable version is being prepared" note instead of a broken link.
