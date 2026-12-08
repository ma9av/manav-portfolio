# Design spec: Manav portfolio

Single source of truth. The boards in `references/` show the same thing visually (they are wireframes in a custom
HTML format: read the markup and values, they are not runnable). Values below are the targets at 1440px (desktop)
and 390px (mobile); between those, scale with `clamp()` and the breakpoints in this file.

## 1. Concept

A single-page, scroll-driven portfolio with an editorial layout and a playful paper-cut look. Big Fraunces type,
lots of empty space, solid colors. One memorable element: a cluster of overlapping flat shapes with hard ink
shadows behind the photo. Everything else stays quiet. Audience: future employers and clients.

## 2. Tokens

| Token | Value | Use |
|---|---|---|
| paper | #ECEAE4 | page background |
| paper-dark | #D9D5C9 | large circle in the backdrop |
| ink | #111111 | text, borders, shadows, the dot disc |
| orange | #FF5A1F | accent, used sparingly |
| orange-light | #FF8A5C | triangle in the backdrop |
| photo stand-in gray | #8C897F | placeholder only |
| Display font | Fraunces 400 and 600 | headings, names, body copy |
| Label font | Space Mono 400, 13px | numbers, meta, nav, buttons |
| Shadow | 6px 6px 0 ink, no blur | the signature of the style |
| Easing (interaction) | cubic-bezier(.2,.8,.2,1), 180 to 200ms | hover, press, menu |
| Easing (entrance) | GSAP back.out(1.8), 0.9s, stagger 0.12 | hero, section titles |

Orange appears at most once or twice per screen. Never use gradients, blur shadows or other accent colors.

## 3. Layout

Global: sections are separated by a 1px ink top border. Section numbers (01 to 05) are Space Mono 13px.
Section titles are Fraunces 600. Side padding is 64px on desktop and 20px on mobile (fluid between).

### Desktop (1440)

- Nav: padding 28px 64px. Left: "Manav" (mono). Right: five links (number + label), then a pill "Resume" (1px ink border, radius 999, padding 10px 20px). Gap 32px.
- Hero: min-height 560, padding 40px 64px 56px. Name "Manav." Fraunces 600, 220px, line-height .9, letter-spacing -5px. Tagline Fraunces 400, 28px, max-width 560, margin-top 32, line-height 1.3. "Scroll" label mono, bottom-left (left 64, bottom 24).
- Hero art: SVG box 520 x 455 on the right, right offset 32px, floating `hero.artBottomOffsetDesktop` (161px) above the hero bottom. Photo cutout sits in the box (section 4). Exact responsive behavior is in section 11.
- Ticker: full-width strip, top and bottom 1px ink borders, padding 18px 64px, mono 13px, single line, clipped. Content is the ticker list repeated. It scrolls as a marquee when `features.tickerMarquee` is on.
- Section grid: padding 64px, two columns `320px 1fr`, gap 48px. Left column: number above title (72px). Alternation: About = title left, Experience = title right (right aligned), Projects = left, Stack = right. Contact is single column.
- About: bio Fraunces 400, 32px, line-height 1.35, margin-bottom 40. Below, 4 skill boxes in 4 columns, gap 16, each 1px ink border, radius 12, padding 20, mono.
- Experience: rows `200px 1fr 220px`, gap 24, padding 24px 0, bottom border. Dates (mono), role (Fraunces 600, 32px), company (mono).
- Projects: same row layout (number, name 32px, tag). The first row shows the preview area: 220px tall, 1px dashed ink border, radius 12 (the real site shows the project preview here on hover/focus).
- Stack: 3 columns, gap 32. Each group: mono heading with bottom border (padding-bottom 12), then Fraunces 400, 26px, line-height 1.6 list.
- Contact: number, then "Say hello." Fraunces 600, 220px, line-height .9, letter-spacing -4px. Row of: orange pill (email), ink pill ("Download resume"), then GitHub and LinkedIn text links. Pills: mono, padding 20px 32px, radius 999. Footer: margin-top 96, top border, padding-top 20, "Manav, 2026" left, "Back to top" right.

### Mobile (390)

- Nav: padding 22px 20px, "Manav" left, two-bar menu button right (44px tap target). No inline links.
- Hero: name above photo. Name 100px, line-height .9, letter-spacing -3px. Tagline Fraunces 400, 20px. Hero art full width under the text, flush with the ticker (offset 0). Same shapes, same style.
- Ticker: padding 16px 20px.
- Sections: padding 40px 20px. Number, then title 52px, then content, all single column. Experience and Stack titles are right-aligned (the mobile version of the alternation); About and Projects left. Content stays left-aligned.
- About: bio 22px / 1.4, skills in a 2 x 2 grid (gap 12, padding 16).
- Experience: each row stacked: dates, role (24px), company, bottom border.
- Projects: accordion rows. Row = name (24px) + "+" / "-" on the right. Expanded shows tag and a 120px preview. First row (Localbima) starts expanded.
- Stack: groups stacked; each list is 2 columns, Fraunces 400, 22px / 1.6.
- Contact: "Say" and "hello." on two lines, 96px, line-height .9, letter-spacing -2px. Full-width pills (padding 18px, gap 12), then GitHub left and LinkedIn right, footer margin-top 56.

### Mobile menu

Full-screen overlay (390 x 844 board). Background ink, padding 22px 20px. Top: "Manav" (mono, paper) and a close "x". Five rows: number (mono 13px, orange) and title (Fraunces 600, 44px, paper), each row padding 18px 0 with a 1px #444 bottom border. Bottom, pinned: orange pill "Download resume" (ink text), then GitHub and LinkedIn mono links, space-between. Focus ring color is paper inside the overlay.

## 4. Hero backdrop (the signature)

Geometry: `assets/hero-backdrop.svg`, viewBox 320 x 280. Four pieces, each = hard ink shadow (offset 6,6) + top shape:
paper-dark circle r84 at (120,118), orange blob around (210,170), light-orange triangle (40,252)-(84,178)-(128,252), ink disc r34 at (252,68) with a 3 x 3 grid of paper dots.
Rules: pieces always overlap each other, nothing covers the face, at most one ink-filled shape and one dominant orange.
Photo: a transparent cutout placed over the SVG, bottom-aligned, framed in x 95 to 235 (29.7% to 73.4% of the box width), height up to 71% of the box. `assets/photo-placeholder.svg` shows the frame. If `/photo.png` is missing, render the placeholder.
Mobile uses the same four pieces, scaled to the full width.

## 5. Motion

Entrances (bouncy, GSAP, values from `config.motion`):
1. On load, each piece animates from its `from` offset/rotation (SVG units, `svgOrigin` = piece origin) to rest, autoAlpha 0 to 1, in order circle, blob, triangle, disc, stagger 0.12, duration 0.9, ease back.out(1.8).
2. Each shadow grows from 0,0 to 6,6 over 0.4s, starting at 70% of its piece's duration.
3. The photo rises from y 60 to 0 and fades in, starting after about 60% of the pieces' stagger window.
4. Name and tagline fade up 24px, starting with the first piece. Total sequence under 2s. Text is readable immediately (no waiting on the animation).
Pointer parallax (fine pointers only, after the intro): pieces follow the pointer by `depth` px, shadows shift by 6 - n*8, 0.5s power2.out. Reset on leave.
Scroll (ScrollTrigger, once, start "top 80%"): section titles slide 40px in from their own side (left sections from the left, flipped from the right), 0.7s power3.out. As the hero leaves the viewport, pieces drift apart (scrubbed, subtle). A squiggle progress line draws along the right edge of the viewport as the page scrolls (stroke-dashoffset scrubbed 0 to 1). Mobile: no pointer parallax, no continuous loops, entrance plays once.
Reduced motion: no entrance, parallax, scroll or marquee animation; everything shown at rest.

## 6. Micro effects (snappy, CSS)

- Nav links: squiggle underline grows left to right on hover/focus (`assets/squiggle-underline.svg` as repeat-x background, width 0 to 100%, 250ms).
- Project rows: on hover translateX(8px), background paper, hard shadow plus 1px ink ring, 200ms. Press: back to rest, no shadow.
- Buttons: hover translate(-3px,-3px) with a 5px hard shadow (ink button uses orange shadow, orange button uses ink); press flattens. 180ms.
- Stack chips (optional): hover orange fill, translateY(-2px) rotate(-3deg).
- Everything behind `@media (hover: hover)`. Visible `:focus-visible` outline 2px ink, offset 3px.

## 7. Custom cursor

Tail-less arrowhead (`assets/cursor-arrow.svg`, 22px, tip is the hotspot). Fine pointers only (`(hover: hover) and (pointer: fine)`) and `features.customCursor`. Follows the pointer with zero lag. Scale 1.3 over interactive elements (a, button, [role=button], rows, chips), 0.88 while pressed, 180ms. Hidden when the pointer leaves the window. Native cursor stays over text inputs and selectable text areas. Never on touch. Hide the native cursor only while the custom one is mounted and visible.

## 8. Mobile interactions

- Menu: opens as the ink overlay; items stagger in (0.4s power3.out, 0.05 stagger), close reverses faster. Body scroll locked while open. Focus moves into the overlay, trapped, returns to the button on close. Esc closes. Link click closes and scrolls. Button has `aria-expanded` and `aria-controls`; overlay is `role="dialog" aria-modal="true"` with a label.
- Projects accordion: rows are real buttons with `aria-expanded`. Tap toggles, one open at a time. Desktop: the preview area reveals on hover and focus of a row.

## 9. Accessibility and performance

- Semantic landmarks (header, nav, main, section with aria-labelledby, footer). One h1.
- Text contrast 4.5:1 minimum. Decorative SVG `aria-hidden`. Photo has alt text from config.
- Fonts via `next/font` (self-hosted). Photo via `next/image` with `priority`, explicit sizes.
- No layout shift on load. Lighthouse targets on mobile: performance 90+, accessibility 100, best practices 100, SEO 100.
- JS animation bundle limited to GSAP core, ScrollTrigger, and `@gsap/react`.

## 10. Acceptance checklist

- At 1440 and 390 the page matches the boards: sizes, spacing, alternation, hero composition.
- All copy and motion numbers come from `config/site.config.ts`; changing them changes the site.
- Everything usable by keyboard. No hover effect fires on touch. Reduced motion shows a static page.
- No console errors, no hydration warnings, no layout shift.

## 11. Pinned values (things the boards do not show at other widths)

Hero layout by viewport width:
- Under 900px: stacked, as the mobile board. Name clamp(5.5rem, 26vw, 220px). Art full width under the tagline, no offset. No "Scroll" label.
- 900px to 1099px: desktop sections, hero still stacked. Art width min(100%, 520px), pushed to the right, no offset. No "Scroll" label.
- 1100px and up: the desktop board. Hero `position: relative`, min-height 560, padding 40px 64px 56px. Name clamp(9rem, 15.3vw, 220px). Art is absolutely positioned: right 32px, bottom 161px (config), width clamp(380px, 36vw, 520px), aspect-ratio 320 / 280 (so 520 x 455 at 1440). "Scroll" label absolute, left 64px, bottom 24px. Check there is no overlap between name and art from 1100 to 1440; if there is, lower the name's vw.

Ticker marquee: 40px per second, moving left, separator " / ". Render the list twice in one track and translate the track -50% (seamless). Duration = half the track width / 40. Pauses on hover for fine pointers. Off (static, clipped) under reduced motion. Repeat items enough that each half is wider than the viewport.

Scroll drift (900px and up only): ScrollTrigger on the hero, start "top top", end "bottom top", scrub 0.6, ease none. Pieces move apart by their `drift` (SVG units): circle (-28,-10), blob (30,14), triangle (-12,26), disc (22,-22). The photo does not move. Apply drift to a wrapper group around each piece and pointer parallax to the piece itself, so the two transforms never fight. Disabled on mobile.

Progress squiggle: fixed, top 80px, bottom 80px, right 14px (6px on mobile), width 12px (8px on mobile), pointer-events none, z-index 50 (below the menu overlay at 100). A vertical wave built to fill the height: wavelength 16px, amplitude 4px (3px mobile), ink stroke 1.5px, round caps. Use pathLength=1 and scrub stroke-dashoffset from 1 to 0 over the whole page (start "top top", end "bottom bottom", scrub 0.3). Rebuild on resize. Hidden under reduced motion and while the menu is open.

Section reveal: title translates 40px from its own side and fades in, content under it translates 24px up and fades in, both 0.7s power3.out, once, start "top 80%".

Photo cluster: the SVG backdrop and the photo are one box (a div with the SVG and the next/image inside), positioned as above. Do not position the pieces individually.
