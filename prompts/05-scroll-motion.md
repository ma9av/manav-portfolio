# 05 Scroll motion

Read DESIGN_SPEC.md, config/site.config.ts and the .cursor rules first. Boards for comparison are in references/ (desktop-1440, mobile-390, mobile-menu-390). Work only on this stage. First outline your plan in at most 6 bullets, then implement. When done, list the files you changed and anything that deviates from the spec.

Task: add scroll-driven motion with GSAP ScrollTrigger, per DESIGN_SPEC.md section 5. Registered once in a client-side helper.
1. Section titles slide 40px in from their own side (non-flip from the left, flip from the right), 0.7s power3.out, once, start "top 80%". Content below fades in with them. Content visible without JS.
2. As the hero scrolls out, the four backdrop pieces drift apart subtly (scrubbed). Keep it small.
3. Progress squiggle: a fixed thin SVG squiggle along the right edge whose stroke-dashoffset is scrubbed to total page scroll. Toggle with config.motion.progressSquiggle. aria-hidden.
4. Ticker marquee under the hero: seamless CSS or GSAP loop, pauses under reduced motion, only when config.features.tickerMarquee.
5. Call ScrollTrigger.refresh() after fonts load and after images settle so triggers do not drift.
6. gsap.matchMedia: reduced motion disables all of the above. Mobile: no scrub-heavy effects beyond the progress squiggle.

Acceptance: scrolling feels choreographed, nothing jumps or double-fires, no horizontal scrollbar, reduced motion shows a static page.

Use the exact values in DESIGN_SPEC.md section 11 for the marquee, scroll drift and progress squiggle.
