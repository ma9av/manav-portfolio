# 02 Shapes and hero art

Read DESIGN_SPEC.md, config/site.config.ts and the .cursor rules first. Boards for comparison are in references/ (desktop-1440, mobile-390, mobile-menu-390). Work only on this stage. First outline your plan in at most 6 bullets, then implement. When done, list the files you changed and anything that deviates from the spec.

Task: replace the gray box in the hero with the paper-cut backdrop and the photo.
- Build components/HeroArt/ (HeroArt.tsx + module css) from assets/hero-backdrop.svg. Each of the four pieces is its own small component or a typed map from config.motion.pieces; each renders a shadow group and a top shape, tagged with data-piece="circle|blob|triangle|disc" and data-shadow so GSAP can target them later. Keep the exact geometry and colors from the SVG.
- The shadow offset comes from the CSS variable --shadow-offset (6px). Colors come from CSS variables.
- Photo: next/image with priority, positioned over the SVG, bottom aligned, framed in x 95 to 235 of the 320-wide box (left 29.7%, width 43.75%), max height 71% of the box, object-fit contain. If config.person.photo does not exist, render assets/photo-placeholder.svg instead (no broken image).
- Desktop: art box 520 x 455 on the right, offset from the bottom by config.hero.artBottomOffsetDesktop. Mobile: full width under the tagline, offset config.hero.artBottomOffsetMobile. Set --hero-art-offset from config.
- Decorative SVG is aria-hidden; the photo has alt from config.
- Still static. No GSAP yet.

Acceptance: hero matches the board at 1440px and 390px. The photo placeholder sits where the board shows it. Changing config.theme colors changes the shapes.
