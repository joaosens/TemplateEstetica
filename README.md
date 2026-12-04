# Template‑Estetica

## Overview
Template‑Estetica is a production‑ready landing‑page starter tailored for boutique aesthetic clinics. It delivers a fast, SEO‑friendly, and conversion‑optimized single‑page experience that showcases the professional, luxurious brand image required by high‑end medical service providers.

## Tech Stack
- **Framework:** React 19 (react‑jsx) 
- **Bundler / Dev Server:** Vite 8
- **Styling:** Tailwind CSS 4 + PostCSS, custom design tokens for premium UI
- **Animations:** Framer Motion
- **Icons:** Lucide‑React
- **Fonts:** Self‑hosted @fontsource (Allura, Bodoni Moda, DM Serif Display, Manrope)
- **Type‑checking:** TypeScript 6 (strict, noEmit, erasing syntax only)
- **Linting:** oxlint (React rules, TypeScript support)
- **SEO / Meta:** react‑helmet‑async
- **Deployment:** Static build output (`vite build`) ready for any CDN or Vercel/Netlify.

## Architecture & Features
- **Modular configuration** – `src/config/siteConfig.ts` defines SEO, hero, benefits, services, about, and before‑after sections in a typed interface, enabling a data‑driven UI without code changes.
- **Component library** – All UI components follow a single design system (consistent radius, shadow, spacing) enforced by Tailwind utilities and the `specdriven‑ui` skill guidelines.
- **Hero Section** – Configurable headline, highlighted text, subtitle, primary CTA (WhatsApp link), and badge; layout split left/right with professional portrait and subtle AI‑generated background slideshow.
- **Conversion‑focused blocks** – Benefits, Services, and Before/After cards are rendered from typed arrays, each with icons, micro‑copy, and WhatsApp CTA to drive leads.
- **SEO & Open Graph** – `SiteConfig.seo` supplies title, description, canonical URL, OG image, schema‑org business data, and robots directives; integrated via `react-helmet-async`.
- **Responsive design** – Mobile‑first breakpoints (320‑430 px) with fluid grid that scales to desktop; Tailwind ensures whitespace‑heavy, elegant layout.
- **Performance** – Vite's native ESM bundling, tree‑shaking, and CSS purging keep the final bundle < 150 KB gzipped.
- **Extensibility** – Add new sections by extending `siteConfig.ts` and creating matching React components; TypeScript guarantees type safety.

## Quick Setup
```bash
# 1. Clone repository
git clone https://github.com/your-org/template-estetica.git
cd template-estetica

# 2. Install dependencies (Node 20+ recommended)
pm ci   # or `pnpm i` / `yarn`

# 3. Run development server
npm run dev   # Vite dev server at http://localhost:5173

# 4. Build for production
npm run build   # outputs to `dist/`

# 5. Lint the codebase
npm run lint
```

## Contributing
- Follow the `oxlint` rules (`react/rules-of-hooks`, `react/only-export-components`).
- Keep UI components within the shared design system; avoid custom shadows or radii.
- Update `siteConfig.ts` for content changes; never edit hard‑coded strings in components.

---
*Template‑Estetica is licensed under the MIT License.*