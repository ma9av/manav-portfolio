# Master prompt for Cursor (design only, one shot)

## How to use

1. Make an empty folder, open it in Cursor, and run `npx create-next-app@latest .` yourself (TypeScript yes, ESLint yes, Tailwind NO, App Router yes, src/ no).
2. Optional: copy these from the kit INTO THE PROJECT ROOT (not into a subfolder): the `.cursor` folder, `DESIGN_SPEC.md`, `config/`, `assets/` and `references/`. Copy all of them or none. Do NOT copy `starter/` or `prompts/` for the one-shot.
3. Open Agent mode with the strongest model you have. If Cursor offers Plan mode, start there, read the plan, correct it, then let it build.
4. Either paste everything between the START and END lines, or (better) tag this file and name the part. The SHARED sections (rules, tokens, placeholder copy, config) always apply; Part A and Part B are the two builds. Do Part A first, check it in the browser, then Part B.
5. Run `npm run dev` and check at 390px, 1000px and 1440px. Then use the repair prompts at the bottom, one at a time.

--------------------------------------------------------------------------------
START OF PROMPT

You are building a single-page portfolio website in this Next.js project. Build the DESIGN and INTERACTION only. Use the placeholder copy given below; do not invent real content, stats or links. Put every piece of copy and every tunable number in `config/site.config.ts` so I can replace them later, and make components read from it.

IF THESE FILES ALREADY EXIST in the project (`config/site.config.ts`, `DESIGN_SPEC.md`, `.cursor/rules`, `assets/`, `references/`), use and extend them: keep a single config file, never create a second one. Ignore any `starter/` or `prompts/` folders. If they do not exist, create `config/site.config.ts` yourself and rely on this brief.

=== SHARED: follow these sections whichever part you are building ===

STACK AND RULES
- Next.js App Router, TypeScript strict, CSS Modules plus CSS variables in `app/globals.css`. GSAP with `@gsap/react` (`useGSAP`) and ScrollTrigger. No Tailwind, no three.js, no other UI or animation libraries. Install only gsap and @gsap/react.
- Fonts via `next/font/google`: Fraunces (400, 600) as `--font-fraunces`, Space Mono (400) as `--font-space-mono`.
- Mobile first. Breakpoints: 900px (desktop layout) and 1100px (hero side by side). Verify at 390px and 1440px.
- Hover styles only inside `@media (hover: hover)`. Always provide `:active` and `:focus-visible` (2px ink outline, 3px offset). Tap targets at least 44px.
- Respect `prefers-reduced-motion` (use `gsap.matchMedia()`): no entrance, scroll or marquee animation, content visible immediately. Content must be visible without JS: animate FROM visible content, never hide it with CSS until JS runs. Animate only transform and opacity. Clean up on unmount, safe under React strict mode.
- Semantic HTML: header, nav, main, section (aria-labelledby), footer, one h1. Decorative SVG is aria-hidden. No em dashes anywhere.

DESIGN TOKENS (CSS variables)
paper #ECEAE4 (page background), paper-dark #D9D5C9, ink #111111 (text, borders, shadows), orange #FF5A1F (accent, used sparingly), orange-light #FF8A5C. Shadow: `6px 6px 0 ink`, hard, no blur, no gradients anywhere. Display font Fraunces (headings and body), label font Space Mono 13px (numbers, nav, meta, buttons). Interaction easing `cubic-bezier(.2,.8,.2,1)`, 180 to 200ms. Side padding 64px desktop, 20px mobile, fluid between.

PLACEHOLDER COPY (in config, replaceable)
Name "Manav". Tagline "Full-stack developer in Gujarat, India. I build platforms, from database to button." Nav: About, Experience, Projects, Stack, Contact. Ticker: Django, Next.js, Go, PostgreSQL, Docker, AWS. Bio "[YOUR BIO, 2 TO 3 SENTENCES]". Skills: Backend systems, Frontend apps, APIs, Cloud and deploy. Experience: "[START] to Present / Full-stack developer / Algoriya Tech" plus two rows "[DATES] / [PREVIOUS ROLE] / [COMPANY]". Projects: "Localbima / Insurance broking" plus two "[PROJECT NAME] / [ONE-LINE TAG]". Stack: Backend (Django, DRF; Go; Celery, Redis; PostgreSQL), Frontend (React; Next.js), Infra (Docker; AWS). Contact: "[YOUR EMAIL]", GitHub, LinkedIn. Footer "Manav, 2026".

CONFIG
Create the full config now, including the motion numbers, even when the motion code comes later in Part B. `config/site.config.ts` holds: all copy above, theme colors (applied as CSS variables on html), the hero art offsets (desktop 161px, mobile 0), motion numbers (ease, duration, stagger, per-piece from-offsets, depth and scroll drift, marquee speed, progress squiggle settings), and feature toggles (customCursor, tickerMarquee, scrollDrift, pointerParallax).

=== PART A (layout, shapes, micro effects) ===

PART A: LAYOUT AND SHAPES

Page order: Nav, Hero, Ticker, 01 About, 02 Experience, 03 Projects, 04 Stack, 05 Contact (with footer). Sections are separated by a 1px ink top border. Section numbers are Space Mono, titles Fraunces 600.

Desktop (1440):
- Nav: padding 28px 64px. Left "Manav" (mono). Right: five links (number + label, mono), gap 32px, then a pill "Resume" (1px ink border, radius 999, padding 10px 20px).
- Hero: min-height 560, padding 40px 64px 56px. Name "Manav." Fraunces 600, 220px, line-height .9, letter-spacing -5px. Tagline Fraunces 400, 28px, max-width 560, margin-top 32, line-height 1.3. A mono "Scroll" label bottom-left (left 64, bottom 24, from 1100px up only). On the right, the hero art (see HERO ART): from 1100px up it is absolutely positioned, right 32px, bottom 161px (config value), width clamp(380px, 36vw, 520px), aspect-ratio 320/280, so it is 520 x 455 at 1440; the name uses clamp(9rem, 15.3vw, 220px) there. From 900px to 1099px the desktop sections apply but the hero stays stacked like mobile (art under the text, width min(100%, 520px), pushed right, no offset, no Scroll label). Below 900px the name uses clamp(5.5rem, 26vw, 220px). The SVG backdrop and the photo are one box (a div holding the SVG and the image); position that box, never the pieces individually.
- Ticker: full-width strip under the hero, 1px ink top and bottom borders, padding 18px 64px, mono 13px, one clipped line of tech names separated by " / ". Marquee: 40px per second, moving left, seamless (render the list twice in one track and translate -50%, duration = half the track width / 40), repeat items so each half is wider than the viewport, pauses on hover for fine pointers, static under reduced motion.
- Sections: padding 64px, two columns `320px 1fr`, gap 48px. Left column: number above a 72px title. ALTERNATE sides: About title left, Experience title right and right-aligned (content on the left), Projects left, Stack right. Contact is one column.
- About: bio Fraunces 400, 32px, line-height 1.35, margin-bottom 40; then 4 skill boxes in 4 columns (gap 16, 1px ink border, radius 12, padding 20, mono).
- Experience: rows `200px 1fr 220px`, gap 24, padding 24px 0, bottom border. Dates (mono), role (Fraunces 600, 32px), company (mono).
- Projects: same row layout (number, name 32px, tag). The first row shows a preview area below it: 220px tall, 1px dashed ink border, radius 12. On desktop the preview reveals on hover and focus of a row.
- Stack: 3 columns, gap 32. Each group has a mono heading with a bottom border (padding-bottom 12), then a Fraunces 400, 26px, line-height 1.6 list.
- Contact: number, then "Say hello." Fraunces 600, 220px, line-height .9, letter-spacing -4px. Then an orange pill (email), an ink pill ("Download resume"), then GitHub and LinkedIn text links; pills are mono, padding 20px 32px, radius 999. Footer: margin-top 96, ink top border, padding-top 20, text left and "Back to top" right.

Mobile (390):
- Nav: padding 22px 20px, "Manav" left, a two-bar menu button right (44px target). No inline links.
- Hero: stacked. Name 100px, line-height .9, letter-spacing -3px. Tagline 20px. The hero art goes full width under the text, flush with the ticker.
- Ticker padding 16px 20px. Sections padding 40px 20px, single column: number, title 52px, content. Experience and Stack titles are right-aligned (the mobile version of the alternation), About and Projects left; content stays left-aligned.
- About bio 22px / 1.4, skills in a 2 x 2 grid (gap 12, padding 16). Experience rows stacked (dates, role 24px, company). Stack groups stacked, each list in 2 columns, 22px / 1.6.
- Projects: accordion. Each row is a button: name (24px) and "+" / "-" on the right; expanded shows the tag and a 120px preview. One open at a time, first open initially.
- Contact: "Say" and "hello." on two lines (spans), 96px, line-height .9, letter-spacing -2px. Full-width pills (padding 18px, gap 12), GitHub left and LinkedIn right, footer margin-top 56.

HERO ART (the signature). SVG viewBox 0 0 320 280, four overlapping pieces, each = a hard ink shadow (same shape, fill and stroke ink, offset translate(6 6)) plus the top shape. Stroke ink 2.5, round joins. Tag each piece `data-piece` and each shadow `data-shadow`.
1. circle: cx120 cy118 r84, fill paper-dark.
2. blob: path `M170 140 q40 -30 76 -4 q30 30 4 66 q-36 34 -74 8 q-24 -30 -6 -70Z`, fill orange.
3. triangle: points `40,252 84,178 128,252`, fill orange-light.
4. disc: cx252 cy68 r34, fill ink, with a 3x3 grid of paper dots r3.5 at x 238/252/266 and y 54/68/82.
Photo: a transparent PNG overlay (`/photo.png`) placed over the SVG, bottom aligned, framed in x 95 to 235 of the 320-wide box (left 29.7%, width 43.75%), max height 71% of the box, object-fit contain, via next/image with priority. If the file is missing, render a gray (#8C897F) head-and-shoulders placeholder in that frame (circle cx165 cy118 r38 plus path `M95 280 Q95 190 165 172 Q235 190 235 280 Z`). Nothing may cover the face area.

MICRO EFFECTS (CSS, snappy)
- Nav links: a squiggle underline grows left to right on hover and focus (16 x 6px tile `M0 3 q4 -4 8 0 t8 0`, ink stroke 1.5, repeat-x, element width 0 to 100%, 250ms).
- Project rows: on hover and focus translateX(8px), paper background, hard shadow plus a 1px ink ring, radius 10; pressed returns flat.
- Buttons and pills: on hover translate(-3px,-3px) with a 5px hard shadow (ink button gets an orange shadow, orange button an ink shadow); pressed flattens. Optional stack chips: hover orange fill, translateY(-2px) rotate(-3deg).

=== PART B (motion, cursor, mobile menu) ===

PART B: MOTION AND INTERACTION

Entrance (bouncy, GSAP, values from config, defaults ease back.out(1.8), duration 0.9, stagger 0.12):
- On load each piece animates from its offset to rest with autoAlpha 0 to 1, using svgOrigin at the piece's center: circle from x-150 y0 rotation-30, blob x170 y40 rotation40, triangle x-20 y150 rotation-45, disc x60 y-130 rotation90. Order: circle, blob, triangle, disc.
- Each shadow grows from 0,0 to 6,6 over 0.4s starting at 70% of its piece's duration.
- The photo rises from y60 and fades in after about 60% of the stagger window. Name and tagline fade up 24px. Whole sequence under 2s; text readable immediately.
- After the intro, on fine pointers only, pieces follow the pointer by a depth (circle 10, blob 16, triangle 22, disc 28 px) and shadows shift by 6 - n*8, 0.5s power2.out; reset on leave. No parallax on touch.
Scroll (ScrollTrigger, once, start "top 80%"): section titles slide 40px in from their own side (non-flipped from the left, flipped from the right), 0.7s power3.out, content fades in with them. Scroll drift (900px and up only): ScrollTrigger on the hero, start "top top", end "bottom top", scrub 0.6, ease none; pieces move apart in SVG units: circle (-28,-10), blob (30,14), triangle (-12,26), disc (22,-22); the photo does not move. Apply drift to a wrapper group around each piece and pointer parallax to the piece itself so they never fight. Progress squiggle: fixed, top 80px, bottom 80px, right 14px (6px on mobile), width 12px (8px on mobile), pointer-events none, z-index 50 (the menu overlay is 100); a vertical wave filling the height, wavelength 16px, amplitude 4px (3px mobile), ink stroke 1.5px, round caps; use pathLength=1 and scrub stroke-dashoffset from 1 to 0 over the whole page (start "top top", end "bottom bottom", scrub 0.3); rebuild on resize; hidden under reduced motion and while the menu is open. Content under a title also fades in and rises 24px. Call ScrollTrigger.refresh() after fonts load. No scrub-heavy effects on mobile except the progress squiggle.
Custom cursor: a tail-less arrowhead, path `M1 1 L16 7 L9 9.5 L6.5 16.5 Z`, ink fill with a 1.5px paper stroke, 22px, tip is the hotspot. Only for `(hover: hover) and (pointer: fine)`. Zero-lag position (no easing on position). Scale 1.3 over links, buttons and rows, 0.88 while pressed, 180ms. Hidden when the pointer leaves the window; native cursor stays over text inputs and areas marked `data-cursor="text"`. Never on touch.
Mobile menu (below 900px): full-screen overlay, background ink, padding 22px 20px. Top: "Manav" (mono, paper) and a close "x". Five rows: number (mono 13px, orange) and title (Fraunces 600, 44px, paper), each padding 18px 0 with a 1px #444 bottom border. Pinned at the bottom: orange pill "Download resume" (ink text), then GitHub and LinkedIn in mono, space-between. Items stagger in (0.4s power3.out, 0.05 stagger); close is faster. `aria-expanded` and `aria-controls` on the button, overlay `role="dialog" aria-modal="true"` with a label, focus trapped and returned, Esc closes, body scroll locked, link click closes and scrolls, focus ring is paper inside the overlay.

=== END OF PARTS ===

DELIVERABLE
Build only the part I name (Part A or Part B). If I name none, build both, in order. Part B assumes Part A exists: read the current code first and reuse it, including the data-piece and data-shadow attributes on the hero art.
Create all files, run `npm run build`, and fix any errors or warnings. Then reply with: the file list, anything that deviates from this brief, and anything you were unsure about. Do not add features that are not in this brief.

END OF PROMPT
--------------------------------------------------------------------------------

## Repair prompts (use one at a time, after you have looked at the result)

**Layout fidelity**
Compare the page with this brief at 1440px and 390px. List every difference in sizes, spacing, alternation and hero composition, then fix the mistakes. Do not change anything that already matches. Report what you changed.

**Hero art**
The hero art does not match the brief. Rebuild it exactly from the geometry in the brief: four pieces, each with a hard ink shadow offset 6,6, the photo framed in x 95 to 235 of the box, bottom aligned, nothing covering the face. Confirm it at 390px and 1440px.

**Motion**
Review the GSAP code for strict-mode double runs, missing cleanup, content hidden before JS loads, and ScrollTrigger positions drifting after fonts load. Fix what you find, and confirm reduced motion shows a fully static, readable page.

**Mobile**
Test at 390px with touch emulation. Check the menu (focus trap, Esc, scroll lock, return focus), the accordion (aria-expanded, one open at a time), tap targets of at least 44px, and that no hover effect sticks after a tap. Fix any problems and list them.

**Exact spec line**
(Use when one thing is off.) "[Section and element] should be [value] but is [value]. Fix only that and show the diff."
