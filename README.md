# Shubh, Product Designer

Portfolio landing page, built with Next.js and plain CSS. The page is fully
static, so it can be served from a CDN.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Edit it

- **Text, links, jobs, projects:** `content/site.ts`. Links set to `""` are
  still to be filled in. They look right but do nothing until you add a URL.
- **Résumé:** put `resume.pdf` in `public/` and set `resume: "/resume.pdf"`.
- **Project images:** `images/`. Next.js resizes and compresses them.
- **Styles:** `app/globals.css`, with colours at the top and small-screen rules
  at the bottom.

## Deploy it

Import the repo on Vercel; no settings are needed. For any other host, or a
custom domain you want used in SEO tags, set `NEXT_PUBLIC_SITE_URL`.

## Fonts

Inter, Instrument Serif and Caveat, all under the SIL Open Font License. The
Caveat file only holds a-z, 0-9 and basic punctuation, to keep it small.
