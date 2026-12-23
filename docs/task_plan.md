# Task Plan - Zugba Grill Admin CMS

## Goal
Implement a custom Admin Dashboard and CMS using Firebase (Auth, Firestore, Storage) to allow real-time management of menu items, images, and business details.

## Phases

### Phase 1: Infrastructure & Auth (Complete)
- [x] Initialize Firebase Project via MCP.
- [x] Setup Firebase config in `src/lib/firebase.ts`.
- [x] Implement Admin Authentication (Firebase Auth).
- [x] Create `/admin/login` route.

### Phase 2: Data Modeling (In Progress)
- [x] Define Firestore Schema (Menu, Settings).
- [x] Implement CRUD services for Menu items.
- [x] Setup Firebase Storage for image uploads.
- [ ] Create Site Settings service.
- [ ] Create initial data migration script/seed.
- [ ] Update frontend to fetch data from Firestore instead of static files.

### Phase 3: Admin Dashboard UI
- [ ] Create `/admin` dashboard layout (Side-nav, Header).
- [ ] Implement Menu Manager (CRUD operations).
- [ ] Integrate Firebase Storage for image uploads.
- [ ] Add Site Settings editor.

### Phase 4: Polish & Security
- [ ] Apply Firestore Security Rules.
- [ ] Add loading states and toast notifications (UI/UX Pro Max patterns).
- [ ] Final verification and cleanup.

## Decisions
- **Stack**: React + TanStack Router + Firebase (Modular SDK).
- **Style**: "Smoky Luxury Brutalism" extended to Admin Panel (Dark Mode).
- **Auth**: Email/Password for initial Admin access.

## Errors Encountered
| Error | Attempt | Resolution |
|-------|---------|------------|
| | | |
