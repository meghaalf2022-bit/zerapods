# Zerapods

A static, client-side e-commerce demonstration storefront for **Zerapods**, built with React, TypeScript, Vite, and Tailwind CSS.

> **Demo Notice:** This storefront runs entirely in the browser. It uses `localStorage` for the shopping cart, wishlist, and theme preference. It has no backend server, database, API keys, or payment processing. Contact details and policy pages are clearly marked as placeholders.

## Features

- **Pages:** Home, Shop, Product Details, Cart, Wishlist, Demo Checkout, About, Contact, FAQ, Shipping & Returns, Privacy Policy, and 404
- **Catalog:** 16 original sample products in Indian rupees (`₹`) across Earbuds, Smartwatches, Speakers, Chargers, Power Banks, and Accessories
- **Shopping & Filtering:** Search, category filter controls, max price range slider, sorting, slide-over cart drawer, full cart page, wishlist, and local-only checkout confirmation
- **Design & Accessibility:** Light and dark mode, deep navy/charcoal/white/electric-blue palette, reduced-motion-safe animations, semantic HTML, keyboard navigation, and lazy-loaded local SVG illustrations

## Local Setup

Requirements: **Node.js LTS** (20 or 22 recommended) and `npm`.

```bash
# Install dependencies
npm install

# Start the local development server
npm run dev

# Build the production bundle into dist/
npm run build

# Preview the production build locally
npm run preview

# Run TypeScript type checks
npm run lint
```

## How to Edit Products & Content

- **Products:** Edit the `PRODUCTS` array in `src/data/products.ts`. Each entry includes `id`, `name`, `category`, `price` (in ₹), `shortDescription`, `description`, `image`, `colorOptions`, `highlights`, `specs`, `dimensions`, and `inTheBox`.
- **Product Artwork:** Place local SVG illustrations in `public/images/products/` and reference them with relative paths such as `./images/products/your-item.svg`. Because the app uses `HashRouter` and `base: './'` in `vite.config.ts`, relative asset paths work reliably on subpaths like GitHub Pages.
- **FAQ & Store Highlights:** Edit `WHY_ZERAPODS` and `FAQ_ITEMS` in `src/data/content.ts`.
- **Placeholder Policies & Contact Details:** Update `src/pages/ContactPage.tsx`, `src/pages/ShippingReturnsPage.tsx`, `src/pages/PrivacyPage.tsx`, and `src/components/Footer.tsx` before launching a live store.

## Deployment

### GitHub Pages (Demo)

This repository includes `.github/workflows/deploy.yml`, which builds on every push to `main` and publishes `dist/` using the official GitHub Pages actions.

1. Push this project to a GitHub repository with a `main` branch.
2. Open **Settings → Pages** in your GitHub repository.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main` (or trigger **Actions → Deploy to GitHub Pages → Run workflow**).

### Cloudflare Pages or Netlify

Use these standard static build settings:

- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Node version:** LTS (20+)

Because routing uses `HashRouter`, no special server rewrite rules are required.

## Notes on Dependencies

- Routing uses `react-router-dom` (`HashRouter`).
- Icons use `lucide-react`.
- Tailwind CSS v4 is installed through npm (`tailwindcss` + `@tailwindcss/vite`), not a CDN.
- Avoid collecting sensitive personal data or payments unless you replace the demo checkout with a properly secured backend and payment provider.
