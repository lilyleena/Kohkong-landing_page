# Koh Kong — Cinematic Coastal Experience

A single-page, scroll-driven portfolio piece about the coast of Koh Kong, Cambodia.
Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, GSAP (ScrollTrigger, MotionPath), Framer Motion, Lenis and Lucide icons.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

Add `?still` to the URL to render the page as if reduced motion were on (handy for full-page screenshots).

## Structure

```
src/
  app/                 layout (self-hosted fonts), page, global styles + palette tokens
  content/coast.ts     ALL copy, photo paths, destinations, nature panels, photo credits
  components/
    sections/          Hero, Discover, Ocean (pinned horizontal), Destinations (sticky map),
                       Nature (stacked panels), Finale, Footer
    doodles/           hand-drawn SVG line doodles, the coast map, and the "line boil" filter
    ui/                Nav, magnetic CTA, custom cursor, masked line reveals
    providers/         Lenis smooth scroll wired to GSAP's ticker
  lib/                 GSAP setup + declarative scroll reveals (data-reveal="lines|fade|clip|pen")
  fonts/               Gloock, Schibsted Grotesk, Nanum Pen Script (SIL OFL, via Fontsource)
public/images/         photos + video posters, each with its source/licence embedded in the file metadata
public/video/          silent drone loops (H.264, faststart): hero 720p/1080p, two ocean clips
```

## Video

Drone loops by Ratana Donlee (Pexels License) play in the hero and in two frames of the ocean strip.
`LoopVideo` loads a clip only when it nears the viewport and pauses it when off screen. It never
plays for reduced-motion or data-saver visitors, who keep the poster image instead.
The clips show the Cambodian coast but are not confirmed as Koh Kong. They are the first things to
swap once you have your own (or permissioned) Koh Kong footage. Re-encode with:

```bash
ffmpeg -i in.mp4 -an -t 14 -vf scale=1280:-2 -c:v libx264 -crf 27 -pix_fmt yuv420p -movflags +faststart out.mp4
```

## Swapping in your own footage

Every image is referenced from `src/content/coast.ts`. Replace a file in `public/images/`
(keep the name, or update the path and `width`/`height`) and update its entry in `credits`.

Photos worth replacing first, because their exact location is not verified:

- `dest-koh-sdach.jpg` — stand-in stilt village, not confirmed as Koh Sdach
- `dest-koh-yor.jpg` — Koh Kong-tagged sunset, not confirmed as Koh Yor
- `hero.jpg`, the `ocean-*.jpg` set, `nature-waterfall.jpg`, `nature-mangrove-aerial.jpg` — Cambodian coast / generic, location not specified

Footage from other creators (e.g. TikTok) needs the creator's permission before it goes in.

## Credits

Photos are by the photographers listed in the page footer, used under the Unsplash License,
the Pexels License, CC BY 2.0, CC BY-SA 3.0 and CC BY-SA 4.0. Keep the footer credits if you publish the page.
