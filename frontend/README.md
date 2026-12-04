# AgriConnect Rwanda frontend

React, TypeScript and Vite frontend for the public marketplace and buyer, farmer, and administration workspaces.

## Run locally

```sh
npm install
npm run dev
```

Create a production build with `npm run build`, check types with `npx tsc -b`, or preview a production build with `npm run preview`.

Use the **All pages** link in the public, Buyer, Farmer, or Admin navigation to open the route directory. It links directly to the implemented marketplace pages and all three workspaces.

## Public marketplace

- `/` — Marketplace home
- `/products` — Browse products
- `/products/fresh-tomatoes` — Product detail and inquiry entry point
- `/farmers/marie-uwase` — Public farmer storefront
- `/login`, `/register`, `/forgot-password` — Frontend authentication previews

## Farmer workspace

- `/farmer/dashboard` — Farmer overview
- `/farmer/products` — Manage products
- `/farmer/products/add` — Add or edit a product
- `/farmer/inquiries` — Review and respond to buyer inquiries
- `/farmer/performance` — Performance metrics and charts
- `/farmer/profile` — Edit the farm information and public profile preview

## Administration workspace

- `/admin/dashboard` — Platform overview and moderation activity
- `/admin/users` — Search, filter, invite, edit, and manage local sample users
- `/admin/farmer-verification` — Review local farmer applications and documents
- `/admin/product-moderation` — Review local product listings
- `/admin/categories` — Create, edit, sort, show, hide, and remove marketplace categories
- `/admin/reports-safety` — Review, filter, resolve, and dismiss local safety reports
- `/admin/settings` — Configure local platform, notification, and regional preferences

## Buyer inquiry and design system

- `/buyer/inquiries/new` — Send an inquiry about a marketplace product; inquiries appear in `/buyer/inquiries`
- `/design-system` — Interactive component, color, typography, and state showcase
- `/pages` — Central directory for all public pages and workspaces

Product, inquiry, farm profile, category, report, and platform setting changes are managed in React context for the current browser session. Admin users, verification applications, and moderation listings are also local demonstration data. Image selections remain in the browser; no backend, remote upload, or real administrative operation is used.
