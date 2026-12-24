# Zugba Grill - Official Website & Admin CMS

A high-performance, aesthetically driven web application for **Zugba Grill**, featuring a custom-built content management system.

**Live site:** https://zugba-grill-web.web.app

This is a portfolio project. The restaurant, its contact details and its team are made up.

## 📸 Screenshots

| Home page | Popular dishes |
| --- | --- |
| ![Home page with a burger photo and an Order Now button](./docs/screenshots/home.jpg) | ![Three popular dishes with photos and prices](./docs/screenshots/popular-dishes.jpg) |

| Admin: menu | Admin: site settings |
| --- | --- |
| ![Admin list of dishes with edit and delete buttons](./docs/screenshots/admin-menu.jpg) | ![Admin form for the address, phone, email and opening hours](./docs/screenshots/admin-settings.jpg) |

## 🎨 Aesthetic: Smoky Luxury Brutalism
The site uses a bold, premium design language characterized by:
- Deep charcoal backgrounds (`#0A0A0A`).
- Smoldering ember accents (Custom orange-to-fire gradients).
- Sharp, brutalist architectural shapes.
- Glassmorphism for floating UI elements.

## 🚀 Tech Stack
- **Frontend**: [React 19](https://react.dev/), [Vite](https://vitejs.dev/), [TypeScript](https://www.typescriptlang.org/).
- **Routing**: [TanStack Router](https://tanstack.com/router).
- **Styling**: Vanilla CSS Variables + [MUI (Material UI) v6](https://mui.com/).
- **Animations**: [Framer Motion](https://www.framer.com/motion/).
- **Backend**: [Firebase](https://firebase.google.com/) (Auth, Firestore, Storage, Hosting).

## 🛠️ CMS Features
Accessible via `/admin`, the dashboard allows management of:
- **Menu Items**: Add, edit and delete dishes, with prices, descriptions, availability and tags. Photo uploads need Firebase Storage, which is not turned on.
- **Site Settings**: Edit the tagline, address, hours, and contact information.
- **Inquiries**: Read, track, reply to and delete messages from the contact form.

## 📁 Documentation
For detailed progress and technical strategies, refer to the `/docs` folder:
- [Roadmap & Status](./docs/roadmap.md)
- [SEO Integration Strategy](./docs/seo_strategy.md)
- [Technical Findings](./docs/technical_findings.md)

## 🛠️ Development

### Setup
```bash
npm install
```

### Run Locally
```bash
npm run dev
```

### Check the Code
```bash
npm run lint
```

### Load Sample Dishes
Fills an empty menu. Needs Node 22.18 or newer and an admin login.
```bash
npm run seed
```

### Build for Production
```bash
npm run build
```

---
*© 2026 Zugba Grill. Built with precision and fire.*
