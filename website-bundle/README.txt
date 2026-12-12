Istiak Ahmed Alin — Static Website Bundle (HTML / CSS / JS)
===========================================================

Contents:
- index.html                Entry HTML document
- assets/index-*.css        Compiled Tailwind CSS stylesheet
- assets/index-*.js         Compiled application JavaScript bundle
- assets/aistudio/...       Convocation portrait image
- src/assets/...            Project, website mockup, and article images
- Istiak_Ahmed_Alin_CV.pdf  Downloadable CV PDF
- vercel.json               SPA routing config for Vercel
- _redirects                SPA routing config for Netlify / Cloudflare Pages

How to preview or deploy:
1. Local preview: run `npx serve .` inside this folder (note: opening index.html directly via file:// uses root-relative asset paths, so serve over HTTP or deploy).
2. Vercel / Netlify / Cloudflare Pages: drag-and-drop or deploy this entire `website-bundle` folder directly.
