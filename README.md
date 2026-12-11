# Mini Shop

A small static storefront demo built with Next.js 14 (App Router),
TypeScript, Tailwind CSS and Zustand. No backend, no API routes, no
database, no environment variables and no payments — everything runs in
the browser with local sample data.

🔗 **Live demo:** https://mini-shop-amber.vercel.app/

## What it does

- Product grid with 14 sample products across 4 categories:
  Audio, Wearables, Home and Accessories. Prices in USD.
- Search by name, description or category.
- Filter by category (All / Audio / Wearables / Home / Accessories).
- Sort by Featured, price (low to high / high to low), name (A–Z)
  and top rated.
- Product detail view — click any product to open a modal with its
  full description, rating, reviews and price.
- Cart with add, remove and quantity controls, cart total, and a
  demo checkout (no payment, no real order). Cart state is kept with
  Zustand and saved in the browser (localStorage), so it survives a
  reload.
- Clean, modern, responsive UI. Product visuals are simple CSS
  gradients with initials — no external images.

## Tech

- Next.js 14.2.35 (App Router), React 18, TypeScript
- Tailwind CSS 3.4
- Zustand 4 (cart state, persisted)

## How to run

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm start
```

## Deploy

Static Next.js app with no env vars. Deploy by importing the repo in
Vercel with the default settings (Framework: Next.js, Build Command:
`next build`) and clicking Deploy. No environment variables needed.

## Notes

- All products are sample data in `lib/products.ts` — edit that file
  to change the catalogue.
- The checkout button is a demo only. It clears the cart and shows a
  message; it takes no payment and places no order.

---

Built by [Shifat Hossain](https://github.com/Shifourt) ·
[Portfolio](https://shifathossain.vercel.app) ·
[LinkedIn](https://www.linkedin.com/in/shifathere/)
