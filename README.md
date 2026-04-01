# Alonition Website

Single-page Hebrew website for **Alonition**, built with **Next.js App Router** and a lightweight **Supabase-backed admin panel** for managing the public team/staff section.

## Stack

- Next.js 14 + React 18 + TypeScript
- CSS in a single global stylesheet
- Supabase for public team profiles, admin mutations, and optional image uploads

## Features

- Hebrew-first, `dir="rtl"` layout
- Sticky header + hero with Call and WhatsApp CTAs
- Services grid, highlight cards, social-proof placeholder, FAQ accordion, contact block, embedded map, legal footer
- `/admin` route with a simple password gate using `ADMIN_PASS`
- Public "team" section reads from `public.team_profiles` using the Supabase anon key
- Admin panel can create, update, delete, and optionally upload staff photos to Supabase Storage

## Run Locally

1. Install dependencies:

```bash
npm install
```

2. Copy env values:

```bash
cp .env.example .env.local
```

3. Fill in:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_PASS`
- `SUPABASE_STORAGE_BUCKET` (optional, defaults to `team-photos`)

4. Start the dev server:

```bash
npm run dev
```

## Supabase Setup

### 1. Create the table

Run the SQL in [`supabase/schema.sql`](./supabase/schema.sql).

This creates:

- `public.team_profiles`
- RLS enabled with public read access for `anon`
- `updated_at` trigger
- sample rows

### 2. Storage bucket

Create a public bucket named `team-photos` or set a different name in `SUPABASE_STORAGE_BUCKET`.

If you want browser-accessible images from Storage, keep the bucket public.

### 3. Environment variables

Public website reads with:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

Admin API routes mutate with:

- `SUPABASE_SERVICE_ROLE_KEY`
- `ADMIN_PASS`

## Deploy

### Vercel

1. Import the repository into Vercel
2. Add the same environment variables from `.env.example`
3. Deploy

### Netlify

1. Create a new site from the repository
2. Build command: `npm run build`
3. Publish directory: `.next`
4. Add all environment variables
5. Use the Next.js runtime/plugin if Netlify prompts for it

## Where To Customize

- Main Hebrew copy and CTAs: [`lib/site-content.ts`](./lib/site-content.ts)
- Public homepage sections: [`app/page.tsx`](./app/page.tsx)
- Admin UI: [`components/admin-panel.tsx`](./components/admin-panel.tsx)
- Global look and motion: [`app/globals.css`](./app/globals.css)

## Asset Notes

Royalty-free photo sources currently referenced in the code:

- Hero image: [Pexels - Close Up Photo of Medicinal Herbs](https://www.pexels.com/photo/14379617/)
- Highlight image: [Pexels - Top View of Tea Leaves and Herbs on a Table and in Teapot](https://www.pexels.com/photo/6978215/)
- Detail/sample image: [Pexels - Dried Tea Leaves](https://www.pexels.com/photo/dried-tea-leaves-5501118/)
- Team fallback image 1: [Pexels - Refreshing Herbal Tea with Fresh Mint Leaves](https://www.pexels.com/photo/refreshing-herbal-tea-with-fresh-mint-leaves-35240990/)
- Team fallback image 2: [Pexels - Aesthetic Flat Lay of Herbal Tea with Leaves](https://www.pexels.com/photo/aesthetic-flat-lay-of-herbal-tea-with-leaves-32563087/)

If Alonition later provides brand photography, replace the URLs in `lib/site-content.ts` and `components/team-section.tsx`.

## Notes and Limitations

- Contact info was not available, so the phone, WhatsApp, email, and address are placeholders by design.
- The embedded map currently points to a generic Israel view until a real address is provided.
- Public team refresh is implemented with periodic client refetching. If you want real-time updates, you can extend it with Supabase Realtime later.

