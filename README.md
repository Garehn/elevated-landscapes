# Elevated Landscapes & Construction

Marketing site for a Wollongong-based landscape design, build & construction studio,
working across the Illawarra.

Next.js 15 (App Router) · TypeScript · Tailwind · Framer Motion.

## Running it

```bash
npm install
cp .env.local.example .env.local
npm run dev                              # http://localhost:3000
```

## Routes

| Path | What it is |
|---|---|
| `/` | Home — hero, intro, featured before/after, services, selected work, testimonial |
| `/services` | Garden design, build (including structural / retaining), planting, ongoing care |
| `/process` | Four-step studio process |
| `/portfolio` | Project cards + before/after sliders |
| `/about` | Studio narrative + values |
| `/contact` | Quote form |
| `/api/quote` | `POST` — accepts JSON, validates, sends an email |

## Content

All page copy lives in `lib/content.ts`. Image alt text lives in `lib/unsplash.ts`.
Image files live in `/public/images/{slot}.jpg`.

## Deploy

Static-friendly Next app — deploys cleanly to Vercel.
