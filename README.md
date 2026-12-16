# Costa Menu Guide

Independent Costa Coffee menu price guide for the UK. Next.js static
export — `npm run build` produces `out/`, uploaded to Hostinger
`public_html`. No Node server needed.

## Commands

- `npm run dev` — local development
- `npm run build` — static export to `out/`
- `npm run lint` — ESLint
- `npx tsc --noEmit` — typecheck

## Deploy (shared hosting)

1. Run `npm run build`.
2. Upload the **contents** of `out/` into `public_html` (including the
   hidden `.htaccess` — enable "Show Hidden Files" in the file manager).
3. `.htaccess` forces HTTPS + non-www, so activate SSL first
   (hPanel/cPanel → SSL → AutoSSL), otherwise the site will not open.

## Before launch (domain not bought yet)

- Buy the domain, then set `baseUrl` in `src/data/site.ts` (sitemap,
  canonicals, OG and schema all derive from it) and rebuild.
- Blog posts come from a WordPress CMS subdomain (`cmsBaseUrl` in
  `src/data/site.ts`, or `CMS_BASE_URL` env at build time). Posts are baked
  in at build time: publish → rebuild → re-upload. `sitemap-blogs.xml` is
  generated from the CMS at build time. Keep the CMS out of search indexes:
  WordPress "Discourage search engines" + CMS-side `robots.txt`
  (Disallow: /) + `X-Robots-Tag: noindex` header.
- Set a real contact mailbox in `src/data/site.ts`.
- Push to GitHub once the repo is created (local git only for now).

## Content rules

- Prices are examples checked 15 December 2026, labelled by channel
  (in store / delivery / Costa Express). Never publish an unlabelled or
  invented price; unknown stays blank.
- User content source: `docs/user-content.txt`. Research notes in `docs/`.
- Images are original AI-generated photos (WebP) in `public/images/`.
- Not affiliated with Costa Coffee — disclaimer on every page.
