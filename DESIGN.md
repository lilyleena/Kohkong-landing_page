---
name: Koh Kong
description: A traveller's sketchbook laid over cinematic photographs of Cambodia's southern coast.
colors:
  ocean: "#073B4C"
  teal: "#0B7285"
  seafoam: "#B8DED8"
  sand: "#E9DDC7"
  warm: "#F8F7F2"
  navy: "#071F2B"
  ink: "#0A2A36"
typography:
  display:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "clamp(3.1rem, 10.4vw, 9.75rem)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "clamp(3.2rem, 10vw, 9.5rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Gloock, Times New Roman, serif"
    fontSize: "clamp(2.5rem, 5vw, 4.6rem)"
    fontWeight: 400
    lineHeight: 0.95
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.05rem, 1.25vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "\"ss01\", \"kern\""
  label:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1
    letterSpacing: "0.18em"
  label-cta:
    fontFamily: "Schibsted Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.16em"
  hand:
    fontFamily: "Nanum Pen Script, Comic Sans MS, cursive"
    fontSize: "1.7rem"
    fontWeight: 400
    lineHeight: 1
rounded:
  none: "0px"
  circle: "9999px"
spacing:
  gutter-sm: "20px"
  gutter-md: "32px"
  gutter-lg: "48px"
  container: "1680px"
  section: "clamp(6rem, 12vw, 11rem)"
components:
  cta-magnetic:
    textColor: "{colors.warm}"
    typography: "{typography.label-cta}"
    rounded: "{rounded.none}"
    padding: "12px 0"
  cta-magnetic-well:
    rounded: "{rounded.circle}"
    size: "56px"
  cta-magnetic-well-hover:
    backgroundColor: "{colors.warm}"
    textColor: "{colors.ocean}"
    rounded: "{rounded.circle}"
    size: "56px"
  link-underlined:
    textColor: "{colors.sand}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 0 4px 0"
  nav-bar-solid:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.warm}"
    padding: "20px 48px"
  hand-note:
    textColor: "{colors.sand}"
    typography: "{typography.hand}"
  hand-note-patch:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.sand}"
    typography: "{typography.hand}"
    rounded: "{rounded.none}"
    padding: "4px 12px"
---

# Design System: Koh Kong

## Overview

**Creative North Star: "The Traveller's Sketchbook"**

Every surface is a real photograph or film loop of the coast, and over it a second hand annotates in pen: a sun, gulls, a curled arrow, a boat dragging its wake. The photography carries the weight; the type frames it; the doodles are the one playful voice. Line work is drawn on as the visitor scrolls and then keeps living, wobbling at 8fps like frame-by-frame 2D animation laid over live footage.

The page is built from whole-colour regions, not containers. Deep ocean and dark navy own entire sections and full-bleed frames; warm white carries the one editorial passage. Nothing floats in a card. Images are hard-edged rectangles revealed by clip-path wipes and drifting inside their windows; separation comes from section colour, hairline sand rules and generous air.

Motion is the story: the visitor lands above the coast, slides sideways along the water, follows a drawn route pin to pin, walks through stacked forest panels and ends at sunset. Every effect has a reduced-motion state that tells the same story at rest.

**Key Characteristics:**
- Real, credited photography and drone video, full-bleed or in hard-edged frames.
- Hand-drawn SVG pen strokes with a turbulence "boil", drawn on by scroll.
- Handwritten notes (Nanum Pen Script) as the only annotation voice.
- Huge, tight Gloock display set against a quiet Schibsted Grotesk text face.
- Whole-section colour fields; no cards, no rounded rectangles, no blur.
- Scroll-scrubbed choreography with a complete reduced-motion fallback.

## Colors

A natural coastal palette pinned by the user: two deep blues that own regions, two pale grounds, and seafoam and sand as line-ink.

### Primary
- **Deep Ocean** (#073B4C): the Ocean strip's whole field, text colour on warm grounds, the hover fill of the CTA well on dark tone, and the split Nature panels' ground.
- **Ocean Teal** (#0B7285): the pen and handwriting colour on light grounds (Discover captions, leaf, tideline), the scrollbar thumb, the focus ring on light sections, and the tint behind loading Ocean frames.

### Secondary
- **Seafoam** (#B8DED8): line-ink on dark. Body copy on ocean and navy, rivers and estuary on the map, the boat wake, the underline under "Wild." Also the selection highlight and the default focus ring.
- **Sand** (#E9DDC7): the primary pen colour over photographs and navy. Sun, gulls, boat, map coastline and pins, handwritten notes, hairline rules (at 15-20% alpha), underlined text links, the cursor.

### Neutral
- **Warm White** (#F8F7F2): the body ground of the editorial Discover passage and the text colour on every dark region (at 85-90% for body, 45-80% for meta).
- **Dark Navy** (#071F2B): the deepest field. Html background, Destinations, Nature, Finale and Footer, the solid nav, the base of every legibility scrim, and the patch behind a hand note when it sits on busy imagery.
- **Ink** (#0A2A36): long-form body text on warm white, a half-step softer than Deep Ocean.

### Named Rules
**The Region Rule.** Colour arrives as whole sections and full-bleed frames, never as boxes. A new surface picks its ground from Deep Ocean, Dark Navy or Warm White and fills edge to edge.

**The Line-Ink Rule.** Seafoam and Sand draw on dark and on photographs; Ocean Teal draws on Warm White. Line-ink never fills a shape larger than a map pin.

## Typography

**Display Font:** Gloock (with Times New Roman, serif)
**Body Font:** Schibsted Grotesk (with ui-sans-serif, system-ui)
**Hand Font:** Nanum Pen Script (with Comic Sans MS, cursive)

All three are self-hosted woff2 under the SIL Open Font License. Gloock ships one weight (400); Schibsted Grotesk ships 400 and 500.

**Character:** A high-contrast editorial serif set enormous and tight, a calm grotesk that stays out of the way, and a pen hand that sounds like notes in the margin.

### Hierarchy
- **Display** (400, clamp 3.1rem-9.75rem, 0.92): the hero headline only, bottom-left over a scrim.
- **Headline** (400, clamp ~3.2rem-9.5rem, 0.86-0.9, -0.03em): section openers ("Beyond the Horizon.", "Into the Blue.", "Along the Coast."), split into authored lines that each rise from a mask. Nature's single words run larger, up to 14rem at 0.86.
- **Title** (400, clamp 2.5rem-4.6rem, 0.95): destination names; a pen alias may follow at half size.
- **Body** (400, clamp 1.05rem-1.2rem, 1.65): short story paragraphs, 32-48ch wide. Seafoam on dark, Ink on warm.
- **Label** (400, 0.72-0.8rem, uppercase, 0.18-0.22em): nav links, Explore/Close toggles, the coordinates line, footer meta.
- **CTA Label** (500, 0.95rem, uppercase, 0.16em): the magnetic button text.
- **Hand** (400, 1.5-2.1rem, 1.0): captions, notes and the cursor's label.

### Named Rules
**The Masked Line Rule.** Headlines are authored line by line, each line in its own overflow mask, so they can rise into place. Never let the browser choose the break in a display line.

**The Margin Note Rule.** Nanum Pen Script is for annotations (captions, notes, detail labels, the cursor), never for headlines, body or controls.

## Layout

A centred container (max 1680px) with gutters of 20px, 32px from 640px and 48px from 768px. Sections breathe with clamp-based vertical padding (about 6-12rem top). Inside, a 12-column grid places photographs and text off-axis: a 7-column lead photo against a 4-column story column starting at column 9, overlapping beats, frames offset vertically.

Full-viewport moments use `svh`: the hero, the pinned Ocean strip, each sticky Nature panel and the Finale are 100svh with a minimum height. Full-bleed `sizes` formulas use svh for portrait viewports (for example `(max-aspect-ratio: 16/9) 178svh, 100vw`) so cover crops request enough pixels on tall phones.

Responsive changes are compositional, not just reflow. Below 768px the Ocean strip becomes a native horizontal swipe with snap points; the Destinations map becomes a plate above the list instead of a sticky companion; split Nature panels stack image under copy with a bottom scrim.

**The Off-Axis Rule.** Photos and text never sit in an even grid of equal tiles. Each beat changes width, alignment or vertical offset from the last.

## Elevation & Depth

Flat. There are no box shadows. Depth comes from layering real space: photography behind a navy scrim, a panel scaling back to 0.94 and darkening as the next one slides over it, images drifting inside their frames (parallax and 7% horizontal drift), and a hero that sinks slower than the page.

Legibility over imagery comes from navy-alpha linear scrims (rgba(7,31,43) from about 0.8 at the bottom edge to 0 by mid-frame). Doodles drawn over bright sky carry a soft navy drop-shadow halo (`0 1px 1px rgba(7,31,43,0.55)`, `0 0 10px rgba(7,31,43,0.45)`) so the pen reads; this is a legibility aid, not elevation.

**The Scrim-Only Gradient Rule.** A gradient is allowed only as a navy-alpha legibility scrim over a photograph. Never a colour-to-colour field, never decoration.

## Shapes

Square corners everywhere: photo frames, nav, label patches, rules, the inset frame (1px sand at 30%). Separation is a hairline sand rule at 15-20% alpha.

The only curves are perfect circles: the CTA's 56px icon well, the cursor dot that opens into a 96px labelled ring, and the 8px pulsing dot that marks a playing video. Circles echo the sun doodle; they are not rounded rectangles.

All organic form lives in the pen line: round caps and joins, about 2-3 viewBox units of weight, gently irregular cubic paths, never geometric icon strokes.

**The Square-or-Circle Rule.** A shape is either a hard rectangle or a full circle. No border-radius in between.

## Components

### Magnetic CTA
Narrative, not transactional: a tracked uppercase label followed by a circular outlined well holding an arrow.
- **Shape:** label with no box; 56px circle well with a 1px border (warm at 60% on dark, ocean at 50% on light).
- **Hover:** the well fills (warm on dark with ocean arrow, ocean on light with warm arrow) over 500ms; a 1px underline draws left to right under the label over 700ms on the expo ease; the arrow nudges 2px.
- **Magnetism:** on mouse pointers the whole control leans toward the cursor (28% x, 40% y) on a spring; disabled under reduced motion and on touch.
- **Behavior:** smooth-scrolls to its section through Lenis and moves focus there.

### Text Links and Toggles
- **Style:** tracked uppercase label with a bottom border in sand at 50-70%, brightening to full sand on hover ("Plan the escape", "Explore", footer "Photo credits").
- **Explore/Close:** a Plus icon turns 90° on hover and 45° when open; the details expand by height and fade over 800ms (opacity only under reduced motion).

### Navigation
- **Style:** wordmark in Gloock left, four tracked uppercase links centre, an underlined text link right.
- **States:** transparent over the hero, then a solid navy strip after 85% of the first viewport; hides on scroll down, returns on scroll up (0.9s expo). Link hover draws a sand hairline beneath.
- **Entrance:** arrives last in the hero sequence (1.9s delay). Below 768px the centre links hide.

### Photo Frames
- **Corner Style:** square.
- **Background:** a seafoam, teal or ocean tint shows before the image loads.
- **Reveal:** a clip-path wipe (up, left or right, 1.7s expo.inOut) while the inner image settles from 1.3x scale; then a gentle scroll parallax.

### Hand Notes
- **Style:** Nanum Pen Script, sand on dark (teal on warm), usually paired with a small doodle (curl arrow, sparkle, leaf, fish).
- **On busy imagery:** a flat navy patch (navy or navy at 75%) with 4-6px by 12px padding sits behind the note. No blur.

### Signature: Pen Doodle Layer
Every doodle is an inline SVG whose strokes carry the `.pen` class (no fill, currentColor stroke, round caps). The group takes `filter: url(#boil)`: an feTurbulence (fractal noise, base frequency 0.035) displacing the line by 2.6 units, whose seed cycles through three values every 125ms (8fps) while the tab is visible. Under reduced motion the seed stops.

Strokes are drawn on with a `pathLength=1` dash (dasharray 1, offset 1 to 0, power2.inOut, 1.4s, staggered). GSAP must run with `autoRound: false` or the fractional offset snaps. Gulls also flap (0.9s); the scroll arrow bobs. Doodles are aria-hidden.

### Signature: Ocean Strip and Wake
On desktop the Ocean section pins and its track slides horizontally by its overflow width, scrubbed. A wake path is laid in real pixels to the strip's width so the pen keeps an even weight; it draws behind a sand boat that rides it via MotionPath. Each frame grows from 0.86 scale and a letterbox clip as it arrives. Under reduced motion the wake is fully drawn and the boat rests at 94% of the path.

### Signature: Sketch Map Route
A sticky hand-drawn map (hatched land, sand coast, seafoam rivers) sits beside the destinations list. A dotted sand route is uncovered pin to pin through an SVG mask as the list scrolls; the active pin fills sand, passed pins fill seafoam.

### Loop Video
Silent ambient drone footage over a `next/image` poster. The source is set lazily when within 300px of the viewport, plays only while visible, picks a larger file for wide high-density screens, and fades in over 1.2s once frames move. It never loads under reduced motion or Save-Data; the poster stands.

### Cursor
On fine pointers only: a 10px sand dot (difference blend) that springs after the pointer and opens into a 96px ring with a handwritten label ("Drift", "Explore", "Close") over elements that request one.

## Do's and Don'ts

### Do:
- **Do** fill whole sections and frames edge to edge with Deep Ocean, Dark Navy or Warm White.
- **Do** annotate photographs with `.pen` strokes and Nanum Pen Script notes in sand or seafoam on dark, teal on warm.
- **Do** draw pens on with `pathLength=1` and a dashoffset tween, with `gsap.defaults({ autoRound: false })` in force.
- **Do** put every scroll effect inside `gsap.matchMedia()` with a `(prefers-reduced-motion: no-preference)` branch and a `(prefers-reduced-motion: reduce)` branch that shows the finished state.
- **Do** run smooth scroll as Lenis on GSAP's ticker, and use Framer Motion for pointer-driven UI (cursor, magnetism, nav, expansion).
- **Do** keep text over photographs on a navy-alpha scrim.
- **Do** use real, licensed photography with provenance embedded in each file and a footer credit; flag stand-ins as `verified: false` and never caption them as the named place.
- **Do** use svh in full-bleed `sizes` formulas for portrait cover crops.
- **Do** keep `?still` working: it simulates reduced motion for review captures.

### Don't:
- **Don't** use cards, boxed tiles or rounded-rectangle containers.
- **Don't** use border-radius other than a perfect circle.
- **Don't** use glassmorphism or backdrop blur; a patch behind text is flat navy.
- **Don't** use heavy or colour-to-colour gradients; scrims only.
- **Don't** add box shadows for elevation.
- **Don't** set headlines, body or controls in the pen hand.
- **Don't** use geometric icon glyphs as doodles; doodles are irregular pen paths with the boil.
- **Don't** autoplay video under reduced motion or Save-Data, or load it before it nears the viewport.
