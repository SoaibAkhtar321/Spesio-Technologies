# Spesio Technologies website

Marketing site for Spesio Technologies, a web design and development studio in Greater Noida.

## Stack

Next.js (App Router) + React 19 + TypeScript, hosted on Vercel. Public routes are statically
generated at build time. The contact form posts to the Next.js Route Handler
(`app/api/contact/route.ts`) that emails enquiries through Resend.

## Commands

```bash
npm install
npm run dev          # local Next.js dev server on http://localhost:3000
npm run build        # production Next.js build
npm run start        # serve production Next.js build on http://localhost:3000
npm run lint         # type check and ESLint
```

## Editing content

All copy, services, projects, packages, FAQs and legal text live in `src/content/site.ts`.
Page titles, descriptions, canonical URLs and structured data are generated from it in `src/seo.ts`
and `lib/metadata.ts`.
Next.js generates `/sitemap.xml`, `/robots.txt`, `/llms.txt` and `/llms-full.txt` from the same content.

## Areas page and entity links

The "areas we serve" data lives in `src/content/guides.ts` (the old guides were removed; their URLs 308 in `next.config.ts`).
Schema, sitemap, `llms.txt` and `llms-full.txt` pick it up automatically.
Fill `SITE.socials.linkedin`, `github`, `googleBusinessProfile`, `clutch` and `SITE.founder.sameAs` in
`src/content/site.ts` with real profile URLs: they feed the schema `sameAs` links. Empty values are skipped.
When you change content, update `SITE.updated` so `dateModified` and sitemap `lastmod` stay honest.

## Custom domain

1. Add the domain in Vercel: Project, Settings, Domains.
2. Change `SITE.url` in `src/content/site.ts` to the new domain.
3. Rebuild, deploy, and submit `https://yourdomain/sitemap.xml` in Google Search Console.

## Environment variables

See `.env.example`.

## After each deploy

```bash
npm run indexnow   # tells Bing and other IndexNow engines that pages changed
```

## Placeholders

Business details that still need to be filled in are written as `[PLACEHOLDER: ...]` in
`src/content/site.ts` (guarded by `isPlaceholder()` so they never render while unfilled).
