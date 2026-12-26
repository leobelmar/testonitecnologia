# AGENTS.md

- Public pages set their own title, description, canonical link and og:url with `<Seo>` (src/components/Seo.tsx); index.html carries no canonical. Why: a single static canonical made every page point at the home page.
- The public site address lives only in `SITE_URL` (Seo.tsx), `public/sitemap.xml`, `public/robots.txt` and `public/llms.txt`; change all four together. Why: they must agree for indexing.
- A new public page is added to `public/sitemap.xml` and `public/llms.txt` in the same change; /app, /auth and /download stay out. Why: only pages meant for visitors are indexed.
- Portfolio projects live in `src/data/projetos.ts`; screenshots are CDN assets under `src/assets/projetos/*.asset.json`. Why: one place to add or remove a project.
