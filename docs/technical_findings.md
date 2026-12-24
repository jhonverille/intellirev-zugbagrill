# Technical Notes

## Firebase
- **Project ID**: `zugba-grill-web`, with Firestore in `asia-southeast1`.
- **Data**:
    - `menuItems`: one document per dish.
    - `settings/general`: one document with the tagline, address, phone, email and hours.
    - `inquiries`: messages from the contact form.
    - `admins/{uid}`: marks a user as an admin. Create these in the Firebase console.
- **Firestore Lite**: the site uses `firebase/firestore/lite`, which is much smaller. It has no offline cache or live updates, so changes show on the next page load.
- **Auth and Storage** have their own files in `src/lib`, so visitors to the public pages don't download them.

## Routing
- `src/routes/admin.tsx` sends signed-out visitors to the login page. This is for convenience only: the security rules are what protect the data.
- `src/routeTree.gen.ts` is generated. Don't edit it by hand.

## Design
- **Admin**: dark background (`#0a0a0a`) with ember accents.
- **Fonts**: Bebas Neue for headings and Manrope for text, loaded in `index.html`.

## Deploying
```bash
npm run build
firebase deploy --only hosting
```
Deploy rule changes separately with `firebase deploy --only firestore:rules`.
