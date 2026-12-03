# Bhukkadh SEO, AEO & GEO Audit Report

**Site**: `https://bhukkadh.com` (alternate domain: `https://bhukkadh.hindustaan.in`)  
**Audit Date**: 2026-12-03  
**Scope**: Full codebase audit & implementation across `bhukkad_landing_page/src` and `bhukkad_landing_page/public`

---

## Executive Summary

| Category | Weight | Status | Notes |
|----------|--------|--------|-------|
| Technical SEO | 25% | ✅ Pass | `robots.ts`, `sitemap.ts`, canonicals, `noindex` on private routes, and Next.js metadata routes configured |
| Content Quality & E-E-A-T | 20% | ✅ Pass | Clear legal entity (`Hindustaan Innovations Private Limited`), office address, helpline, policies, and grievance page |
| On-Page SEO | 15% | ✅ Pass | Fixed home page heading hierarchy (`H1 -> H2 -> H3`) and duplicate title suffix on `/support/track` |
| Schema / Structured Data (AEO) | 15% | ✅ Pass | Removed restricted `FAQPage` schema; added `Organization`, `WebSite`, `MobileApplication`, `Service`, `WebPage`, and `BreadcrumbList` JSON-LD |
| Performance (CWV) | 10% | ⚠️ Warning | Added explicit `width`/`height` on App Store / Play Store `<img>` badges; live CWV (LCP, INP, CLS) requires live PageSpeed Insights verification |
| Image Optimization | 10% | ✅ Pass | Replaced outdated `/images/bukkadh.png` OG/Twitter images across 16 subpage layouts with `/images/bhukkadh.png` (`1000x1000`) |
| AI Search Readiness (GEO) | 5% | ✅ Pass | Added `public/llms.txt` & `public/llm.txt` and explicit AI crawler rules in `src/app/robots.ts` |

---

## Detailed Findings & Applied Fixes

### 1. AI Search Readiness (GEO) & Crawler Management
- **Finding**: No `llms.txt` or `llm.txt` existed, and `src/app/robots.ts` lacked explicit AI crawler rules (`OAI-SearchBot`, `ChatGPT-User`, `GPTBot`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`, `Google-Extended`, `Applebot-Extended`, `CCBot`, `Bytespider`).
- **Evidence**: `bhukkad_landing_page/public/` had no `llms.txt` / `llm.txt`; `src/app/robots.ts` previously contained only `userAgent: "*"`.
- **Impact**: AI answer and search engines rely on explicit crawler permissions and structured entity summaries (`llms.txt`) for accurate citation and brand facts.
- **Fix Applied** (`Confirmed`):
  - Created `public/llms.txt` and `public/llm.txt` with verified entity summary, 3-app ecosystem details, official URLs, contact details, and policy links.
  - Updated `src/app/robots.ts` with explicit allow/disallow rules for major search and AI crawlers, `host`, and `sitemap`.

### 2. Sitemap Coverage & Crawl Hygiene
- **Finding**: `src/app/sitemap.ts` used dynamic `new Date()` per request and omitted image hints on `/`, while `/support/track` lacked `noindex` and `robots.ts` disallow rules.
- **Evidence**: `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/support/track/layout.tsx`.
- **Impact**: Dynamic `lastmod` values can signal false updates to search crawlers; private ticket-tracking pages should not appear in search results.
- **Fix Applied** (`Confirmed`):
  - Stabilized `LAST_MODIFIED` in `src/app/sitemap.ts`, tuned priorities across all 16 public routes, and added image metadata on `/`.
  - Added `/support/track` to `disallow` in `src/app/robots.ts` and set `robots: { index: false, follow: true }` in `src/app/support/track/layout.tsx`.

### 3. Structured Data (AEO / Schema.org)
- **Finding**: `src/app/order/layout.tsx` used `FAQPage` schema (restricted by Google since August 2023 to government and healthcare authority sites). Subpages also lacked `BreadcrumbList` and `WebPage` graph links, and root `Organization` JSON-LD lacked `address`, `telephone`, `parentOrganization`, `knowsAbout`, and `MobileApplication` linkage.
- **Evidence**: `src/app/order/layout.tsx` (previously `@type: "FAQPage"`), `src/app/layout.tsx`.
- **Impact**: Using restricted schema types risks structured-data warnings/ineligibility, while rich `Organization`, `WebSite`, `MobileApplication`, `Service`, `WebPage`, and `BreadcrumbList` JSON-LD improves Knowledge Panel, AEO, and GEO entity extraction.
- **Fix Applied** (`Confirmed`):
  - Removed `FAQPage` from `src/app/order/layout.tsx` and replaced it with `WebPage`, `BreadcrumbList`, and `Service` JSON-LD.
  - Enriched root JSON-LD in `src/app/layout.tsx` (`Organization`, `WebSite`, `MobileApplication`).
  - Added shared `src/lib/seo.ts` (`createPageMetadata`, `buildPageJsonLd`) and applied `WebPage` + `BreadcrumbList` JSON-LD across all indexable subpage layouts.

### 4. On-Page SEO & Open Graph Consistency
- **Finding**:
  1. All 16 subpage `layout.tsx` files referenced `/images/bukkadh.png` (`683x366`, outdated black-text logo) with mismatched `800x600` Open Graph dimensions.
  2. `src/app/support/track/layout.tsx` had title `"Track Support Ticket | Bhukkadh Support"`, producing a double suffix with root template `"%s | Bhukkadh"`.
  3. `src/app/page.tsx` used `<h4>` elements inside the hero perks grid before any `<h2>`/`<h3>` and `<h3>` for `"Ordering Happens in the Mobile App"` before any `<h2>`, plus `<img>` download badges without explicit `width`/`height` attributes.
- **Fix Applied** (`Confirmed`):
  - Standardized all subpage OG/Twitter images to `/images/bhukkadh.png` (`1000x1000`) via `src/lib/seo.ts`.
  - Fixed `/support/track` title to `"Track Support Ticket"`.
  - Fixed heading hierarchy (`H1 -> H2 -> H3`) and added `width`/`height` attributes on external App Store / Play Store badges in `src/app/page.tsx`.

---

## Environment Limitations

- Live production URL (`https://bhukkadh.com`) was not audited via remote PageSpeed Insights / external HTTP header checks in this codebase-focused run (`Performance CWV` live metrics such as LCP, INP, and CLS remain `Hypothesis` until verified against the deployed production URL).
- Client-rendered pages (`"use client"`) rely on layout-level server metadata and JSON-LD; SSR HTML output was verified locally via `npm run build` and dev server checks.
