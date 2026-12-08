# 03 Hero entrance

Read DESIGN_SPEC.md, config/site.config.ts and the .cursor rules first. Boards for comparison are in references/ (desktop-1440, mobile-390, mobile-menu-390). Work only on this stage. First outline your plan in at most 6 bullets, then implement. When done, list the files you changed and anything that deviates from the spec.

Task: add the bouncy hero entrance with GSAP, following DESIGN_SPEC.md section 5.
- Client component (e.g. HeroMotion) using useGSAP with a scope ref. Register nothing you do not use.
- Timeline: pieces in order from their config from-offsets (x, y, rotation, svgOrigin = piece origin) to rest, ease, duration and stagger from config.motion.entrance; shadows grow 0 to the shadow offset starting at 70% of each piece's duration; photo rises y 60 to 0 and fades in; name and tagline fade up 24px. Total under 2 seconds.
- Content must be visible without JS and must never flash: animate from the hidden state with gsap.from or fromTo inside useGSAP so server HTML stays visible.
- gsap.matchMedia: under prefers-reduced-motion: reduce, skip everything and show the final state.
- Safe under React strict mode and hot reload (no double animations, clean revert on unmount).
- Pointer parallax after the intro, only for (hover: hover) and (pointer: fine), when config.motion.pointerParallax: pieces move by depth px, shadows by 6 - n*8, 0.5s power2.out, reset on leave.

Acceptance: hero assembles on load, replays correctly after a hot reload, nothing jumps, reduced motion shows the finished hero instantly, no parallax on touch.
