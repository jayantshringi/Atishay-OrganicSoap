<div align="center">
  <img src="soap-website-frontend/public/images/logo.png" alt="Atishay Botanical Seal" width="110" height="110" style="border-radius: 50%;" />

# Atishay Organic — Bespoke Ayurvedic & Organic Skincare

  <p align="center">
    <strong>Motion-Led Personalized Soap Storefront • Cold-Process Botanical Bars • Preservative &amp; Sulfate Free</strong>
  </p>

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-18-blue?style=for-the-badge&logo=react" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.6-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/GSAP-3.15-88CE02?style=for-the-badge&logo=greensock" alt="GSAP" />
    <img src="https://img.shields.io/badge/Node.js-Express-green?style=for-the-badge&logo=node.js" alt="Node.js" />
    <img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge" alt="License" />
  </p>
</div>

---

> ### Portfolio & Demonstration Notice
>
> **This project was built as an end-to-end full-stack e-commerce portfolio showcase.**
>
> - **Cash on Delivery (COD) Only**: Checkout uses Cash on Delivery with form validation so the full order lifecycle, dispatch dashboard, and order tracking work out of the box without third-party payment merchant keys.
> - **Resilient Offline Fallbacks**: The frontend includes seeded fallback product data and quiz matching so browsing and skin diagnostics continue smoothly even when the backend API is offline.

---

## Demo & Screenshots

<!-- TODO: Replace with recorded storefront walkthrough GIF (Hero -> Skin Quiz -> Product Detail -> Cart) -->
> **Demo GIF Placeholder**: `![Atishay Organic Storefront Walkthrough](./docs/demo.gif)` — *Add a short 10–15s recording of hero animations, the skin quiz transitions, and add-to-cart feedback here.*

| Home Hero & Motion Reveals | Botanical Catalog |
| --- | --- |
| ![Hero Showcase](soap-website-frontend/public/images/hero-soap-banner.webp) | ![Aloe Vera Hydration Bar](soap-website-frontend/public/images/products/aloe-vera.webp) |

---

## About Atishay Organic

**Atishay** is a personalized Ayurvedic e-commerce storefront designed around the idea that no two skin profiles are identical. Conventional mass-market soaps often rely on synthetic sulfates and detergents that strip the skin's natural lipid barrier.

Atishay pairs **traditional Indian botanicals** with **GSAP-driven web motion**, responsive design, and structured SEO metadata to deliver a calm, tactile shopping experience.

### Formulation Philosophy

- **pH 5.5 Balanced**: Gentle on the skin's acid mantle to reduce irritation.
- **Cold-Crafted Vegetable Glycerine**: Humectant-rich base that helps retain natural moisture.
- **Allergen Exclusion Filtering**: Skin diagnostic quiz screens out user sensitivities before recommending bars.
- **100% Plant-Based & Cruelty-Free**: Biodegradable packaging with zero sulfates or parabens.

---

## Flagship Botanical Formulations

| Formulation | Category | Target Skin | Key Actives | Price |
| --- | --- | --- | --- | --- |
| **Aloe Vera & Shea Intense Hydration Bar** | `hydration` | Dry & Dehydrated | Cold-Pressed Aloe Gel, Raw Shea Butter, Sweet Almond Oil, Vitamin E | ₹399 |
| **Haldi & Neem Clarifying Anti-Acne Bar** | `acne` | Oily & Acne-Prone | Wild Kasturi Turmeric, Steam-Distilled Neem, Tea Tree, Jojoba Oil | ₹399 |
| **Pure Sandalwood (Chandan) Calm Bar** | `sensitive` | Sensitive & Redness-Prone | Mysore Sandalwood, Rosewater Hydrosol, Shea Butter, Kaolin Clay | ₹449 |
| **Kashmiri Kesar (Saffron) Glow Bar** | `radiance` | Dull & Uneven Tone | Kashmiri Mogra Saffron, Raw Wild Honey, Sweet Almond Oil, Vitamin E | ₹499 |

---

## Key Features

### 1. Personalized Skin Quiz & Recommendations (`/quiz`, `/quiz/results`)
- Interactive multi-step skin profile diagnostic with GSAP step transitions, animated progress bar, and live 3D soap visualizer (`SoapPreview`).
- Dedicated `/quiz/results` page displaying primary formulation matches, complementary safe picks, and allergen filtering.

### 2. Catalog, Filters & Product Detail Pages (`/products`, `/products/[slug]`)
- Filter by category (`hydration`, `acne`, `sensitive`, `radiance`), skin type (`dry`, `oily`, `sensitive`, `combination`), and price tier, alongside sorting and debounced URL-synced search.
- Multi-image gallery selector, full ingredient & benefit breakdown, customer reviews with submission form, and Schema.org `Product` JSON-LD metadata.

### 3. Cart, Checkout & Order Tracking (`/cart`, `/checkout`, `/orders`)
- Persistent cart state with quantity clamping, remove controls, coupon validation (e.g. `WELCOME10`), and integer-safe subtotal/shipping math (free shipping over ₹499).
- Per-field COD checkout validation (10-digit Indian phone, 6-digit PIN code, accessible error alerts) and post-order tracking timeline.

### 4. Motion, Performance & Accessibility
- Reusable GSAP + ScrollTrigger utility layer (`src/lib/gsap/`) synced with Lenis smooth scroll, cart badge micro-interactions, route transitions, and full `prefers-reduced-motion` support.
- Next.js `Image` optimization with WebP imagery, dynamic lazy-loaded Recharts admin analytics, keyboard focus indicators, skip-to-content link, loading skeletons, and custom `404`/`error` boundaries.
- Mobile Lighthouse scores verified locally against `next start`: **99** Performance, **100** Accessibility, **100** Best Practices, **100** SEO.

---

## Tech Stack

```
Atishay Full-Stack Architecture
│
├── Frontend (soap-website-frontend)
│   ├── Framework: Next.js 14.2 (App Router), React 18, TypeScript & JSX
│   ├── Styling & Icons: Tailwind CSS 3.4, Lucide React
│   ├── Animation & Scroll: GSAP 3.15 (ScrollTrigger), Lenis
│   ├── Fonts: next/font/google (Poppins, Inter, Lora)
│   ├── Charts (lazy-loaded): Recharts
│   └── State & Services: React Context API, Zustand, Axios, Supabase JS
│
└── Backend API (soap-website-backend)
    ├── Runtime: Node.js & Express.js
    ├── Auth & Database: Supabase (PostgreSQL + JWT Auth) with in-memory fallbacks
    └── Security: Helmet, CORS, Express Rate Limit
```

---

## Repository Structure

```
Atishay-OrganicSoap/
├── soap-website-frontend/
│   ├── public/images/                 # WebP product & hero assets, brand logo
│   ├── src/
│   │   ├── app/                       # Next.js App Router pages, layouts, sitemap & robots
│   │   ├── components/                # UI sections, ProductCard, Header, Footer, admin charts, motion
│   │   ├── context/                   # AuthContext & CartContext
│   │   ├── lib/gsap/                  # ScrollTrigger singleton, reduced motion & reveal helpers
│   │   ├── services/                  # API client + fallback demo catalog
│   │   └── styles/                    # Tailwind globals & focus styles
│   ├── .env.example                   # Frontend environment template
│   ├── next.config.js
│   └── tailwind.config.js
└── soap-website-backend/
    ├── src/
    │   ├── config/                    # Supabase config
    │   ├── controllers/               # Products, orders, auth, admin handlers
    │   ├── middleware/                # Auth & rate-limit guards
    │   └── routes/                    # /api/products, /api/orders, /api/quiz, /api/coupons, /api/admin
    ├── .env.example                   # Backend environment template
    └── package.json
```

---

## Setup & Verification

### 1. Prerequisites
- **Node.js** 18+ and **npm**

### 2. Clone the Repository

```bash
git clone https://github.com/jayantshringi/Atishay-OrganicSoap.git
cd Atishay-OrganicSoap
```

### 3. Configure Environment Variables

```bash
# Backend
cp soap-website-backend/.env.example soap-website-backend/.env

# Frontend
cp soap-website-frontend/.env.example soap-website-frontend/.env.local
```

### 4. Install & Run Locally

```bash
# Terminal 1: Backend API (http://localhost:5000)
cd soap-website-backend
npm install
npm run dev

# Terminal 2: Next.js Storefront (http://localhost:3000)
cd soap-website-frontend
npm install
npm run dev
```

### 5. Lint, Typecheck & Production Build

```bash
cd soap-website-frontend
npm run lint
npm run typecheck
npm run build
```

---

## License

Developed and maintained by **Jayant Shringi**. Licensed under the MIT License.
