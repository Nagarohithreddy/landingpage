# VSM Group — React site

This is your uploaded `vsm_group_Redesigned.html` converted into a proper
React + Vite project. **Nothing about the design was changed** — same
colours, layout, copy, spacing, and behaviour (FAQ accordion, scroll-reveal
animations). The CSS in `src/index.css` is copied verbatim from your file.

The one intentional addition: the Google Fonts link now loads the **true
italic weights** of Playfair Display (`ital,wght@1,700;1,900`). Your hero
headline uses `<em>` for "build digital", and the original font import only
requested upright weights — so the browser was faking the italic with a
synthetic slant. It now renders the real italic cut of the typeface instead.
Nothing else about the fonts changed.

## Structure
- `src/App.jsx` — assembles the page and runs the scroll-reveal observer
  (same `IntersectionObserver` logic as your original inline `<script>`)
- `src/components/` — one component per section (Nav, Hero, Clients,
  Services, StatsBand, HowWeWork, FAQ, CTABand, Footer), each with the
  exact same markup/classes as the original HTML
- `src/index.css` — your original styles, unchanged

## Run it locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
**Option A — Vercel CLI**
```bash
npm install -g vercel
vercel
```
Framework preset: **Vite**, build command `npm run build`, output directory `dist`.

**Option B — GitHub + Vercel dashboard**
1. Push this folder to a new GitHub repo.
2. vercel.com → New Project → import the repo.
3. Vercel auto-detects Vite. Click Deploy.
