# SEO Integration Strategy

This document explains how we are baking SEO into the core of your website, rather than treating it as an afterthought.

## 1. Technical Foundation (The "Engine")
**Goal**: Ensure search engines can crawl, index, and understand your site without friction.

*   **Semantic HTML**: We will use proper tags (`<header>`, `<main>`, `<article>`, `<footer>`) instead of generic `<div>` soup. This helps search engines understand the *structure* of your content.
*   **Performance First**: By using **Vite** and **Suspense-first** architecture, we ensure fast load times (LCP) and stability (CLS). Speed is a direct ranking factor (Core Web Vitals).
*   **Mobile-First**: The design will be responsive by default, satisfying Google's mobile-first indexing requirement.
*   **SSR/SSG Compatible**: Using modern React practices ensures content is renderable and visible to crawlers.

## 2. On-Page Optimization (The "Content")
**Goal**: Make individual pages attractive to users and relevant to search queries.

*   **Dynamic Meta Tags**: We will implement a system to manage `<title>` and `<meta name="description">` tags for every page.
    *   *Titles*: Will be catchy and keyword-rich (e.g., "Best Grill in Town | Zugba Grill").
    *   *Descriptions*: Will function as "ad copy" to improve Click-Through Rate (CTR) from search results.
*   **Header Hierarchy**: We will strictly enforce `H1` -> `H2` -> `H3` structure. Search engines use this to understand the relative importance of content.
*   **Canonical URLs**: We will set `<link rel="canonical">` to prevent "duplicate content" issues if your site can be accessed via multiple URLs (e.g., `www` vs non-`www`).

## 3. Structural & Navigation (The "Map")
**Goal**: Help search engines discover all your pages and understand their relationship.

*   **Sitemap.xml**: We will auto-generate a `sitemap.xml` file that lists all your public pages, making it easy for Google to find them.
*   **Robots.txt**: We will configure this file to guide crawlers to your sitemap and keep them away from irrelevant admin/private pages.
*   **Logical Routing**: Using **TanStack Router**, URL structures will be clean and descriptive (e.g., `/menu/grilled-pork` instead of `/menu?item=123`), which is better for users and SEO.

## 4. Advanced Enhancements (The "Boost")
**Goal**: Stand out in search results with "Rich Snippets".

*   **Schema Markup (JSON-LD)**: We will inject structured data that explicitly tells Google "This is a Restaurant", "This is a Menu Item", or "This is a Review".
    *   *Benefit*: This can lead to your star ratings, price range, or operating hours appearing directly in Google search results, significantly boosting visibility.

## Summary Checklist
- [ ] **Core Web Vitals**: Fast, stable loading.
- [ ] **Metadata**: Unique titles/descriptions for every page.
- [ ] **Structure**: Clean HTML and URLs.
- [ ] **Discovery**: Sitemap + Robots.txt.
- [ ] **Rich Results**: Schema Markup.

## 5. External Setup (The "Verification")
**Goal**: Claim your ownership and tell Google you exist.

*   **Google Business Profile (GBP)**: *Essential for Local SEO.* This puts you on **Google Maps** and the "Local Pack" (the map listing at the top of search results). We will ensure your website URL is linked here.
*   **Google Search Console (GSC)**: *Essential for Technical Health.* This is the dashboard where we submit your `sitemap.xml` and monitor for crawling errors. It's how you "tell" Google to index your site immediately.
*   **Google Analytics 4 (GA4)**: *Essential for Measurement.* While not a ranking factor, you need this to know *who* is visiting and *where* they come from.
