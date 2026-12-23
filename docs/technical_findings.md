# Findings - Zugba Grill Admin CMS

## Firebase Details
- **Project ID**: zugba-grill-web
- **Collections**:
    - `menuItems`: Document per dish with pricing and image refs.
    - `siteSettings`: Global config for address, hours, etc.
    - `inquiries`: Customer contact form leads.

## UI/UX Patterns (Pro Max)
- **Admin Layout**: sidebar-controlled with table-view for management.
- **Micro-interactions**: Spinners for uploads, toast for "Saved" states.
- **Branding**: Dark BG (`#0A0A0A`), orange accents, readable typography (Manrope).

## Technical Notes
- Using Firebase v11 (Modular SDK).
- TanStack Router protected routes for `/admin/*`.
