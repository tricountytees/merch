# Merch Storefront (Next.js 14 + Google Sheets)

A simple headless storefront using **Next.js 14 App Router**, **TypeScript**, and **Tailwind CSS**. Product data comes from Google Sheets via a Google Service Account.

## Routes

- `/` Home page with link to shop
- `/shop` Product grid (ACTIVE items only)
- `/trending` Product grid filtered where `origin=TREND`
- `/p/[slug]` Product detail with color/size selection and disabled checkout placeholder
- `/api/products` Returns derived products JSON from Google Sheets, cached/revalidated every 120 seconds

## Sheet Columns (control fields)

Expected header row columns:

`phrase_text, status, origin, category, priority, preferred_color, color_mode, extra_colors, force_colors, design_override, notes`

## Derived fields

Computed in code:

- `title` from `phrase_text`
- `slug` as `slugify(phrase_text)-<6-char hash>`
- `blank_model` fixed to `GILDAN_5000`
- classic colors: `Black, White, Sport Grey, Navy`
- sizes: `S, M, L, XL, 2XL, 3XL`
- resolved colors based on `color_mode`, `extra_colors`, `force_colors`, and `preferred_color`
- variants generated from all color × size combinations
- SKU format:
  `GT-GILDAN5000-<COLORCODE>-<SIZE>-CC-<TEMPLATE>-<PHRASEHASH>`

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Copy env file:

   ```bash
   cp .env.example .env.local
   ```

3. Set values in `.env.local`:

   - `GOOGLE_SHEETS_ID`
   - `GOOGLE_SERVICE_ACCOUNT_JSON` (single-line JSON)

4. Share the Google Sheet with the service account email (Viewer access).

5. Run dev server:

   ```bash
   npm run dev
   ```

6. Open http://localhost:3000

## Notes

- No database is used.
- No Stripe integration.
- No CustomCat integration.
- No AI generation.
