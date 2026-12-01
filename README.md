# Luong Ha Thu — Portfolio

Storytelling portfolio built with Next.js (App Router), GSAP and Lenis. Concept: "an autumn river" with a paper-boat mascot.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content

All copy is placeholder (lorem ipsum).

- `data/site.ts`: name, tagline, about, timeline, skills, marquee, email, socials. Wrap words in `*stars*` to set them in the italic serif accent.
- `data/projects.ts`: projects. Add an `image` (a file in `/public`) to replace the illustrated cover.
- Portrait: put a file in `/public` and set `site.about.portrait`.

## Structure

- `app/`: routes (`/` and `/projects/[slug]`), layout, global CSS
- `components/`: one component per section, plus shared effects (Loader, InkTransition, Cursor, ShaderBackground, SmoothScroll)
- `lib/`: GSAP setup, scroll helpers, loader signals, text splitting
- `design/index.html`: the original single-file design prototype
- `docs/`: design spec and build prompt
