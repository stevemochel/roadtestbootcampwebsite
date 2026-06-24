# Road Test Bootcamp — Marketing Website

Single-page marketing site for **Road Test Bootcamp**, an iOS app that helps parents get their
teen ready to pass the road test the first time. Built as a plain static site for **Netlify** —
no build step required.

## Stack

- **Plain static HTML/CSS/JS** — `index.html`, `styles.css`, `main.js`. Drops straight onto Netlify.
- **Font:** [Fredoka](https://fonts.google.com/specimen/Fredoka) (Google Fonts) — a free rounded
  typeface standing in for the brand's commercial **VAG Rounded**. If you license VAG Rounded for
  web, replace the Google Fonts `<link>` in `index.html` (and `thanks.html`) with `@font-face`
  declarations and update `--*` font fallbacks in `styles.css`.
- **Icons:** [Lucide](https://lucide.dev) via CDN (pinned `0.469.0`), initialized in `main.js`.
- **Images:** optimized **WebP** (universally supported; the audience is iPhone users). Total page
  weight ~0.4 MB of assets.

## Files

| File | Purpose |
|------|---------|
| `index.html` | The full landing page |
| `styles.css` | All styles / design tokens |
| `main.js` | FAQ accordion, announcement-bar dismiss, icon init, footer year |
| `thanks.html` | Contact-form success page (`/thanks`) |
| `netlify.toml` | Publish dir, `/thanks` redirect, security + cache headers |
| `robots.txt` / `sitemap.xml` | SEO |
| `assets/` | Logo, app screenshots, social share image |

## Contact form (Netlify Forms)

The contact form in `index.html` is **static HTML** so Netlify's deploy-time bot detects it. It uses
`data-netlify="true"`, a hidden `form-name=contact`, and a `bot-field` honeypot. On submit, Netlify
captures the submission and redirects to `/thanks`.

### One manual step after first deploy

Submissions are stored in **Netlify → Forms**. To get them emailed, set up a notification:

1. Netlify dashboard → **Forms** → **Form notifications** → **Add notification** →
   **Email notification**.
2. Set the recipient to the desired inbox (the design handoff specified
   **`steve@fgltechnologies.com`** — confirm whether that or `steve@freshgreenlight.com` should
   receive submissions).

This is a dashboard setting and intentionally **not** in the code.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Configurable values

- **App Store:** `https://apps.apple.com/us/app/road-test-bootcamp/id6767928888`
- **Privacy Policy:** `https://roadtestbootcamp.com/privacy`
- **Instagram / Facebook:** `https://instagram.com/roadtestbootcamp` · `https://facebook.com/roadtestbootcamp`
- The announcement bar can be removed by deleting the `#announce` block in `index.html`; visitors who
  dismiss it won't see it again (remembered in `localStorage`).
- Update `https://roadtestbootcamp.com/` in the canonical/OG/sitemap URLs if the production domain differs.
