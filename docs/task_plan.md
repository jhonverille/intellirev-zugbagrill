# Task Plan - Zugba Grill Admin CMS

> The original build plan, kept for reference. See [roadmap.md](./roadmap.md) for the current status.

## Goal
Implement a custom Admin Dashboard and CMS using Firebase (Auth, Firestore, Storage) to allow real-time management of menu items, images, and business details.

## Phases

### Phase 1: Infrastructure & Auth (Complete)
- [x] Initialize Firebase Project via MCP.
- [x] Setup Firebase config in `src/lib/firebase.ts`.
- [x] Implement Admin Authentication (Firebase Auth).
- [x] Create `/admin/login` route.

### Phase 2: Data Modeling (Complete except uploads)
- [x] Define Firestore Schema (Menu, Settings).
- [x] Implement CRUD services for Menu items.
- [ ] Setup Firebase Storage for image uploads. (Code is ready; needs a paid plan.)
- [x] Create Site Settings service.
- [x] Create initial data migration script/seed.
- [x] Update frontend to fetch data from Firestore instead of static files.

### Phase 3: Admin Dashboard UI (Complete except uploads)
- [x] Create `/admin` dashboard. (Uses cards instead of a side-nav.)
- [x] Implement Menu Manager (CRUD operations).
- [ ] Integrate Firebase Storage for image uploads. (Code is ready; needs a paid plan.)
- [x] Add Site Settings editor.

### Phase 4: Polish & Security (Complete)
- [x] Apply Firestore Security Rules.
- [x] Add loading states and on-page success and error messages.
- [x] Final verification and cleanup.

## Decisions
- **Stack**: React + TanStack Router + Firebase (Modular SDK).
- **Style**: "Smoky Luxury Brutalism" extended to Admin Panel (Dark Mode).
- **Auth**: Email/Password for initial Admin access.

