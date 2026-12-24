# Roadmap & Status

Zugba Grill is a portfolio project: a restaurant website with an admin area for editing the menu, business details and customer messages. It is live at https://zugba-grill-web.web.app.

## Done

**Public site**
- Home (popular dishes, opening hours, location), Menu, About, Contact and a page-not-found screen.
- Dishes come from the `menuItems` collection. The address, phone, email, hours and tagline come from the `settings/general` document.
- The contact form saves messages to the `inquiries` collection.

**Admin (`/admin`)**
- Email and password login. Public sign-up is turned off.
- Menu: add, edit and delete dishes, with availability and Popular, Spicy and Vegetarian tags.
- Inquiries: read, filter, track, reply to and delete messages.
- Site Settings: edit the tagline and contact details.

**Infrastructure**
- Firestore security rules: visitors can read the menu and settings and send an inquiry. Only admins can do anything else.
- Firebase Hosting, with each page's code loaded when it is opened.

## Not done

- **Dish photo uploads:** the code and `storage.rules` are ready, but Firebase Storage needs a paid plan. Sample dishes use Unsplash links.
- **Automated tests and CI:** none in the repository yet.
- **Alerts for new inquiries:** messages only appear in admin.
- **Online ordering:** Order Now opens the menu.
- **Firebase major upgrade:** clears the last 4 `npm audit` warnings, which come from a package that isn't in the browser code.

## Project layout

- `/docs`: roadmap, SEO notes and technical notes.
- `/scripts`: `seed.js`, which fills an empty menu with sample dishes.
- `/src/features`: code for auth, home, inquiries, menu and settings.
- `/src/routes`: the public and admin pages.
- `/src/components`: shared layout and interface pieces.
- `/src/lib`: Firebase and data-fetching setup.
