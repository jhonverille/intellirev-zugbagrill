# Project Roadmap & Status

This document tracks the progress of the **Zugba Grill** website and Admin CMS project.

## 🌟 Project Vision
A premium, "Smoky Luxury Brutalist" web experience for Zugba Grill, powered by a custom real-time CMS for the owner to manage menu items, prices, business details, and customer inquiries without touching code.

---

## ✅ Completed Milestones

### 1. Infrastructure (Firebase)
- **Firebase Project**: Linked to `zugba-grill-web`.
- **Services Initialized**:
    - **Authentication**: Email/Password for Admin.
    - **Firestore**: Collections for `menuItems`, `siteSettings`, and `inquiries`.
    - **Storage**: Organized bucket for food images and site assets.
    - **Hosting**: Configured for Single Page Application (SPA).
- **Core SDK**: Firebase Modular SDK (v11+) initialized in `src/lib/firebase.ts`.

### 2. Admin CMS (The Engine)
- **Auth Guard**: Secure routing for `/admin` ensures only logged-in users see the dashboard.
- **Brutalist Login**: Custom premium login page with glassmorphism and validation.
- **DASHBOARD**: Central hub with navigation to Menu, Images, and Settings.
- **Menu Manager (CRUD)**:
    - **List View**: Real-time display of menu items from Firestore.
    - **Creation/Editing**: Form to update name, price, description, and category.
    - **File Upload**: Native integration with Firebase Storage for dish images.
    - **Availability**: Instant "Sold Out" toggle.

### 3. Frontend & Design
- **Architecture**: Vite + React + TanStack Router.
- **Design System**: "Smoky Luxury Brutalism" using custom HSL tokens, CSS variables, and MUI v6.
- **Key Pages**: Home, Menu, About, Contact (Static templates).
- **SEO**: Integrated `react-helmet-async` and structural SEO strategy.

---

## 🚀 Work In Progress & Future Tasks

### Phase 4: Dynamic Integration (Next Up)
- [x] **Menu Sync**: Connect the public `/menu` page to fetch directly from the `menuItems` Firestore collection.
- [x] **Global Info Sync**: Link the Footer and Contact page details (address, phone, email, hours) to the `settings/general` document, edited in `/admin/settings`.
- [x] **Lead Management**: Connect the public contact form to the `inquiries` collection, with an admin page to read, track and delete messages.

### Phase 5: Final Polish
- [ ] **Image Optimization**: Auto-conversion to WebP for faster load times.
- [ ] **Security Hardening**: Final review of Firestore Security Rules (Public Read / Admin Write).
- [ ] **Deployment**: Final production build and subdomain connection.

---

## 📂 Project Organization
- `/docs`: Roadmap, SEO strategy, and technical findings.
- `/src/features`: Modular logic for Auth, Menu, and Settings (hooks, services, components).
- `/src/routes`: TanStack Router configuration for public and admin areas.
- `/src/components`: UI building blocks and layouts.
- `/src/lib`: Third-party initializations (Firebase).
