# Finlit — Tax & Accounting Services Website

A production-ready marketing site for Finlit, built to a Stripe/Vercel-grade standard:
premium typography, scroll-triggered motion, an interactive hero, and a conversion-focused
structure — no build step required.

## How it's built

- **No bundler needed.** React 18, React DOM, and Framer Motion are loaded as native
  ES modules straight from `esm.sh` via an import map in `index.html`. Open the site
  in any modern browser (or host it anywhere as static files) and it just works.
- **`htm`** gives the components JSX-like syntax (`html\`<div>...\`\``) without a
  compile step.
- **Modular components** — one file per section, under `js/`:
  `Nav`, `Hero`, `TrustBar`, `Services`, `WhoShouldFile`, `WhyFile`, `DueDates`,
  `VideoSection`, `Testimonials`, `About`, `Contact`, `Footer`.
- **`js/lib.js`** holds the shared `html` tag, Framer Motion variants, a count-up hook,
  and the whole inline icon set (single-weight stroke icons, no external icon library).
- **`styles.css`** holds every design token (color, type, radius, shadow) as CSS
  variables at the top — change the palette or fonts from one place.

## Design system

| Token | Value | Use |
|---|---|---|
| `--ink` | `#060a12` | Hero / footer background |
| `--navy-950/900` | `#081b30` / `#0b2a4a` | Headlines, dark surfaces |
| `--teal-500/600` | `#14939e` / `#0e7c86` | Primary accent, icons |
| `--electric` | `#3b6fed` | Secondary accent, CTA gradient |
| `--paper` | `#f5f6f8` | Light section background |

Display type: **Space Grotesk** · Body: **Inter** · Data/mono: **IBM Plex Mono**
(used for dates, refund figures, and stats — a nod to ledgers and calculators).

## Running locally

Just open `index.html` in a browser, or serve the folder so relative paths resolve cleanly:

```bash
cd finlit-site
python3 -m http.server 8080
# visit http://localhost:8080
```

## Deploying

Any static host works as-is (Vercel, Netlify, GitHub Pages, S3 + CloudFront):

1. Upload the whole `finlit-site` folder (or drag-and-drop it onto Vercel/Netlify).
2. No build command, no install command, no environment variables needed.
3. Point your domain at it.

## Editing content

- **Copy & data:** each section's text lives in a small array or JSX block at the
  top of its file (e.g. `SERVICES` in `js/Services.js`, `TEAM` in `js/About.js`).
- **Phone / email / address:** search for `+91 12345 67890` and `hello@finlit.in`
  across `js/Nav.js`, `js/Hero.js`, `js/Contact.js`, `js/Footer.js`.
- **Contact form:** `js/Contact.js` currently simulates a submit (for demo purposes).
  Wire the `onSubmit` handler to your email service, form backend, or CRM webhook
  before going live.
- **Logo:** `assets/logo.png` (transparent background, cropped from your source file).

## Notes for a live launch

- Replace the simulated form submission in `Contact.js` with a real endpoint.
- Add real team photos in place of the placeholder avatar icons in `About.js`.
- Swap the video placeholder in `VideoSection.js` for an embedded player once you
  have a walkthrough video.
- Consider pre-bundling (Vite/Next.js) once the site is stable, for slightly faster
  first paint — the current CDN-module approach is fully functional and fast, but a
  bundled build shaves a few extra requests on first load.
