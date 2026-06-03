# SEYEN — Daily Lash Maps

Finished eyes. Zero guesswork.

A Next.js marketing site for SEYEN Daily Maps — pre-sticky underlash clusters, already mapped to your eye shape.

## Stack

- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS v4
- **Fonts:** Instrument Serif + Inter via `next/font/google`
- **Video:** Cloudinary CDN
- **Images:** `public/gallery/` + `public/brochure/`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Media

Large files (video, gallery images, brochure images) are excluded from git via `.gitignore`. Host them on Cloudinary or another CDN and update the URLs in:

- `app/components/HeroSection.tsx` → `VIDEO_URL`
- `galleryItems` array → `img` paths
