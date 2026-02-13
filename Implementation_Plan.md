# Website Implementation Plan

## Goal
Create a premium, high-performance website using a strict, production-grade architecture (React, TypeScript, TanStack Router, Suspense-first data fetching) that is ready for the user's specific design references and features.

## User Review Required
> [!IMPORTANT]
> **Tech Stack Decision**: This plan follows the strict `frontend-dev-guidelines` skill which recommends:
> - **Build System**: Vite (fast, modern)
> - **Routing**: TanStack Router (type-safe, folder-based)
> - **State/Data**: TanStack Query (Suspense-first, caching)
> - **Styling**: MUI v7 (as per skill) OR Vanilla CSS/Tailwind (if you prefer). *Please confirm your styling preference.*
> - **Language**: TypeScript (Strict)

## Proposed Changes

### Phase 1: Project Initialization & Tooling
#### [NEW] [Project Scaffold]
- Initialize Vite project with React + TypeScript (`npm create vite@latest`)
- Configure strict `tsconfig.json` (no implicit any, strict null checks)
- Set up path aliases (`@/` -> `src/`, `~features` -> `src/features`, etc.)
- Install core dependencies: `@tanstack/react-router`, `@tanstack/react-query`, `mui`, `framer-motion` (for animations).

### Phase 2: Core Architecture Setup
#### [NEW] [Architecture Components]
- **Routing**: Set up `src/routes/` with `__root.tsx` and basic structure (Lazy loaded).
- **Data Layer**: Configure `QueryClient` with strict Suspense defaults (no global `isLoading`).
- **Feature Structure**: Create generic feature folders (`features/core`) to prove the architecture.
- **UI Shell**: Implement a premium, responsive Layout component (Header, Footer, Main Content Area).
    - [ ] Add `AnimatePresence` to layout for smooth page transitions.

### Phase 3: Feature Implementation (Detailed - "HotBite" Style)
> [!NOTE]
> **Design Direction**: Dark Theme (Black/Charcoal background) with **Vibrant Red/Orange Accents**. High-impact food photography.
- **Hero Section**:
    - [ ] Full-width dark hero with large food image floating on right.
    - [ ] **Animation**: Hero image slides in from right, text fades up.
    - [ ] Bold typography headline vs subtle body text.
    - [ ] Primary "Order Now" CTA in Red.
- **Menu Page (Tabbed Interface)**:
    - [ ] Create `features/menu` with a **Category Tab System** (e.g., Grilled, Crunchy, Veggie).
    - [ ] Display items in a responsive grid interacting with the tabs.
    - [ ] **Animation**: Grid items stagger-fade in when switching tabs.
    - [ ] Hover effects on food cards to show "Add to Cart" or "Order".
- **Location & Contact**:
    - [ ] **Stylized Map Section**: Dark map container with address list on side.
    - [ ] **Bold Footer**: Red background section containing the Contact Form and Footer Links, exactly like the reference.
    - [ ] **Animation**: Footer elements slide up on scroll.
- **Social & Gallery**:
    - [ ] **Masonry Grid**: Display social images in a tight, modern grid layout.
    - [ ] Connect `features/about` with a collage-style image layout.
- **Online Ordering**:
    - [ ] "Order Now" buttons to trigger modal or external link (user to confirm).

### Phase 4: Verification & Polish
- **Performance**: Audit Web Vitals (LCP, CLS) using `seo-fundamentals` metrics.
- **Aesthetics**: Apply "WOW" factors.
    - [ ] Implement **Scroll Reveal** animations (elements fade in as you scroll down).
    - [ ] Add smooth **Page Transitions** (slide/fade) between routes.
- **SEO Base**: Implement semantic HTML structure (H1-H6 hierarchy) and basic meta tags.

### Phase 5: Advanced SEO Implementation
#### [NEW] [SEO Optimization]
- **Meta Tags**: Implement `seo-meta-optimizer` strategy (compelling titles, descriptions with emotional triggers).
- **Structure**: Apply `seo-structure-architect` principles (siloing, logical hierarchy, internal linking).
- **Schema**: Implement `schema-markup` (JSON-LD) for `Organization`, `WebSite`, and other relevant types based on content.
- **Sitemap & Robots**: Generate `sitemap.xml` and `robots.txt`.
- **Analytics**: Integrate Google Analytics 4 (GA4) for traffic measurement.


## Verification Plan

### Automated Verification
- **Type Check**: `tsc --noEmit` must pass with zero errors.
- **Linting**: `eslint .` must be clean.
- **Build**: `npm run build` must succeed without warnings.

### Manual Verification
- **Dev Server**: Run `npm run dev` and verify localhost loads.
- **Routing**: Navigate between placeholder pages to verify TanStack Router lazy loading.
- **Suspense**: Verify that "loading" states uses the Suspense boundary.
- **SEO Check**: Inspect source to verify meta tags, canonical links, and JSON-LD schema are present and valid.

