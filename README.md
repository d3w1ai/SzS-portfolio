# Sonia Szyc — Portfolio Website

A fast, single-page portfolio site for Polish actress and singer **Sonia Szyc**, aimed at casting directors and agents. Built with [Astro](https://astro.build) and plain CSS — no frameworks, no backend. Dark, cinematic, editorial design with one job: getting people to **contact her**.

## Sections

1. **Hero** — name, tagline, YouTube showreel (click-to-load facade), contact button
2. **Galeria** — responsive photo grid with a lightbox
3. **Muzyka** — YouTube singing performances
4. **O mnie** — biography with the Mastercard Rising Star (OFF CAMERA) award callout
5. **Prasa** — list of press mentions
6. **Kontakt** — e-mail + Instagram, linked from the hero button

## Editing content — one file

**All text, videos, photos and links live in [`site.config.mjs`](site.config.mjs)** in the project root. You never need to touch anything in `src/` to update content. Every placeholder in that file is marked with a `⚠️ PLACEHOLDER` comment explaining exactly what to put there.

### Swapping in real media

| What | How |
|---|---|
| **Showreel** | In `site.config.mjs`, set `showreel.youtubeId` to the 11-character ID from the YouTube URL (for `youtube.com/watch?v=ABC123def45` the ID is `ABC123def45`). |
| **Music videos** | Same as the showreel — edit the `music` array. Add/remove entries freely. |
| **Photos** | Drop JPG files into `public/images/` (portraits ~1200×1800 px, landscapes ~1800×1200 px, ideally under 400 KB each), then update `src`, `alt` and `ratio` in the `gallery` array. Delete the placeholder `.svg` files afterwards. |
| **E-mail** | Set `email` in `site.config.mjs`. |
| **Bio & press** | Edit the `bio` paragraphs and `press` array in `site.config.mjs`. |
| **Social preview image** | Replace `public/og-image.jpg` with a real photo, **1200×630 px JPG** (currently a 1×1 px dark placeholder). |
| **Favicon** | Replace `public/favicon.svg` (currently an "SS" monogram placeholder). |
| **Final domain** | After deploying, set `site` in `astro.config.mjs` to the real URL so social-media previews use correct absolute links. |

## Running locally

Requires [Node.js](https://nodejs.org) 18.17+ (tested on Node 22).

```bash
npm install     # first time only
npm run dev     # dev server at http://localhost:4321
npm run build   # production build into dist/
npm run preview # serve the production build locally
```

## Deploying to Vercel

No configuration needed — Vercel detects Astro automatically.

**Option A — Git (recommended):**
1. Push this folder to a GitHub/GitLab/Bitbucket repository.
2. On [vercel.com](https://vercel.com), click **Add New → Project**, import the repository, and click **Deploy**. Every future `git push` redeploys automatically.

**Option B — CLI:**
```bash
npm install -g vercel
vercel          # follow the prompts; accept the detected Astro defaults
vercel --prod   # production deploy
```

After the first deploy, update `site` in `astro.config.mjs` to the assigned URL and redeploy.

## Design notes

- Dark palette with a single gold accent (`--accent` at the top of `src/styles/global.css`). Change that one variable to re-color the contact buttons, section labels, hover states and the award callout everywhere at once.
- One typeface site-wide (Space Grotesk from Google Fonts, system-font fallback).
- Gallery, music, and press use rounded "tile" cards with a subtle hover lift.
- YouTube videos use a click-to-load facade (thumbnail + play button), so no YouTube JavaScript loads until a visitor actually plays a video. Embeds use the privacy-friendly `youtube-nocookie.com` domain.
- Scroll fade-ins respect the user's `prefers-reduced-motion` setting and degrade gracefully without JavaScript.

## Assumptions

Decisions made while building, since the brief left them open:

1. **Single page, anchor navigation.** Casting directors skim; one scrolling page with anchors (`#galeria`, `#kontakt`…) converts better than subpages. No separate nav bar — the hero CTA and natural scroll carry the flow.
2. **Placeholder YouTube ID `M7lc1UVf-VE`** (a neutral YouTube Developers video) is used for the showreel and both music slots so embeds and thumbnails demonstrably work before real IDs are supplied.
3. **Placeholder e-mail `kontakt@example.com`** — deliberately an obviously-fake domain so a placeholder deploy can't misdirect real inquiries to an address nobody owns.
4. **Placeholder photos are SVG graphics** labelled with the expected aspect ratio, so the grid renders correctly with zero binary assets in the repo; they're meant to be deleted once real JPGs are added.
5. **Award wording** — the callout reads "Laureatka nagrody Mastercard Rising Star przyznawanej na festiwalu Mastercard OFF CAMERA w Krakowie"; adjust in `site.config.mjs` if the official phrasing differs.
6. **Typeface** — Space Grotesk (Google Fonts, `font-display: swap`, system fallback) is used for everything — headings and body — for a consistent, modern look. Self-host the font later if you want zero third-party requests.
7. **Bio placeholder text** is visibly marked `[TEKST ZASTĘPCZY — …]` in Polish so it can't be mistaken for real biography copy on a placeholder deploy.
8. **No cookie banner** — the site sets no cookies; YouTube embeds are click-to-load and use `youtube-nocookie.com`, which is why no consent UI was added. Revisit if analytics are ever added.
9. **`site` in `astro.config.mjs`** defaults to `https://szyc-portfolio.vercel.app` so Open Graph URLs are valid absolute links out of the box; change it once the real domain is known.
