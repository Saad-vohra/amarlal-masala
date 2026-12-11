# Amarlal Masala — Website Demo

Premium multi-page brand website for Amarlal Masala (Godhra, Gujarat · Since 1992).
Built with Next.js 15 (App Router), Tailwind CSS v4, Framer Motion and Lucide icons.

## Run

```
npm install
npm run dev        # http://localhost:3100
npm run build && npm start   # production build, also on :3100
```

## Structure

- `src/lib/data.ts` — single source of truth for categories, products (names, pack sizes,
  notes), recipes and company details. All product data is taken from *CATALOGUE 2025*.
- `src/components/home/*` — homepage sections (Hero, ValueStrip, CategorySection,
  FeaturedProducts, BrandStory, Collections A–E, VarunShowcase, QualitySection,
  PartnershipSection, RecipeSection, DistributorSection).
- `src/components/*` — shared UI (Navbar with search + mega-menu, Footer, ProductCard,
  ProductCarousel, ProductBrowser, EnquiryForm, Reveal, PageHero…).
- `src/app/*` — pages: Home, Our Story, Products, `/categories/[slug]`, `/products/[slug]`,
  Quality, Recipes, Partnerships, Contact.
- `public/images/*` — packaging, logos, marks and photography extracted directly from the
  catalogue PDF (transparent PNG layers → trimmed WebP). Packaging artwork is unmodified.

## Content notes

- No prices, ratings, ingredients or nutrition values are invented. Small "₹10 / ₹5 pack"
  labels appear only where the catalogue lists them as pack variants.
- Products listed in the catalogue without a pack photo (e.g. Chicken / Mutton / Shahi
  Garam Masala, Sunth & Ganthoda powders, Blended Whole Spices, Cooking Soda, Institutional
  Packs) show an ingredient image labelled "Illustrative image" or a typographic tile.
- Recipes are illustrative flavour inspiration, labelled as such.
- Enquiry forms validate on the client only; no backend is connected, and the confirmation
  message says so.
