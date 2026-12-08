<div align="center">

<img src="assets/icon.png" width="88" alt="Aurum icon" />

# Aurum website

The showcase site for [Aurum](https://github.com/thekirankumarv/aurum), the Android app for live Indian gold, silver and platinum rates.

**[aurumrates.vercel.app](https://aurumrates.vercel.app)**

</div>

![Aurum website preview](app/opengraph-image.jpg)

## What's on the page

- **Hero** with a live download button. The version, size and APK link come from the GitHub releases API and refresh every hour, so a new app release shows up without touching this repo.
- **Metals tracked**: gold (24K, 22K, 18K, 14K), silver and platinum.
- **Feature tour**: a sticky phone whose screen follows the feature you're reading (stacked on mobile).
- **Widget**, **extras**, a **screenshot rail** with the light theme, **how prices work**, **install steps** and an **FAQ**.

Screenshots shimmer while they load, fade in when ready and fall back to their caption if an image fails. Motion respects `prefers-reduced-motion`.

## Stack

Next.js (App Router) and plain CSS. No UI or animation libraries.

- `next/image` with static imports for sized, lazy, AVIF/WebP screenshots
- `next/font` for Space Grotesk and JetBrains Mono, self-hosted
- Metadata, Open Graph image, JSON-LD, `sitemap.xml` and `robots.txt`

## Develop

```sh
npm install
npm run dev      # http://localhost:3220
npm run check    # production build + type check
```

## Layout

| Path | What it is |
|---|---|
| `app/page.tsx` | All sections and copy |
| `app/tour.tsx` | Feature tour with the sticky phone |
| `app/shot.tsx` | Image with shimmer and error fallback |
| `app/reveal.tsx` | Scroll reveal |
| `app/mark.tsx` | The Aurum logo as SVG |
| `app/site.ts` | URLs and the latest-release lookup |
| `app/shots.ts` | Screenshot imports |
| `assets/` | App icon and screenshots (WebP) |

## Updating screenshots

Take the 1080-wide PNGs from the app repo's `screenshots/`, convert them to 720 px wide WebP at quality 82, and drop them into `assets/shots/` with the same names.

## Deploy

Hosted on Vercel and connected to this repo: every push to `main` deploys to production, and pull requests get preview URLs.

## License

[MIT](LICENSE) © Kiran Kumar V
