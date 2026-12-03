# Bhukkadh SEO, AEO & GEO Action Plan

## Completed in Codebase

1. **[Critical / AEO]** Replaced restricted `FAQPage` JSON-LD in `src/app/order/layout.tsx` with `WebPage`, `BreadcrumbList`, and `Service` schema.
2. **[High / GEO]** Created `public/llms.txt` and `public/llm.txt` with verified brand, 3-app ecosystem, contact, and policy index information.
3. **[High / GEO & Technical]** Updated `src/app/robots.ts` with explicit AI crawler directives (`OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `Bytespider`), `/support/track` disallow, `host`, and `sitemap`.
4. **[High / Technical]** Updated `src/app/sitemap.ts` with stable `lastModified`, tuned priorities across all 16 public routes, and root image metadata.
5. **[High / AEO & Schema]** Enriched root `src/app/layout.tsx` JSON-LD (`Organization` with address/phone/knowsAbout/parentOrganization, `WebSite`, `MobileApplication`) and added `WebPage` + `BreadcrumbList` JSON-LD across all indexable subpages via `src/lib/seo.ts`.
6. **[Medium / On-Page & Social]** Replaced outdated `/images/bukkadh.png` OG/Twitter images across all 16 subpage layouts with `/images/bhukkadh.png` (`1000x1000`), fixed double title suffix and `noindex` on `/support/track`, fixed heading hierarchy on `src/app/page.tsx`, and added `width`/`height` attributes to store badge `<img>` tags.

---

## Recommended Next Steps (Post-Deploy)

1. **[High / Verification]** After deploying to `https://bhukkadh.com`, verify `/sitemap.xml`, `/robots.txt`, `/llms.txt`, and `/llm.txt` return HTTP `200` and submit `https://bhukkadh.com/sitemap.xml` in Google Search Console & Bing Webmaster Tools. (If `bhukkadh.hindustaan.in` also remains live, configure 301 redirects or ensure `NEXT_PUBLIC_SITE_URL=https://bhukkadh.com` in production.)
2. **[High / Schema Validation]** Test `/` and `/order` and `/download` in Google's Rich Results Test and Schema Markup Validator to confirm zero errors on the updated JSON-LD graphs.
3. **[Medium / Core Web Vitals]** Run PageSpeed Insights (mobile) on the live domain to measure LCP, INP, and CLS; consider converting large `"use client"` landing pages (`src/app/page.tsx`, `src/app/about/page.tsx`) to Server Component shells with smaller interactive client islands to reduce client JS bundle size and improve INP/LCP.
4. **[Medium / Security Headers]** Configure HTTP security headers (`Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) in `next.config.ts` `headers()` or at the hosting/CDN edge.
5. **[Low / Content & E-E-A-T]** Expand city/neighborhood landing copy (e.g., Raipur service areas, cuisines) with unique, helpful local content if expanding beyond Raipur (avoiding doorway/thin location pages).
