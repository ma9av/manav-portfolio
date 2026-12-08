# 07 Custom cursor

Read DESIGN_SPEC.md, config/site.config.ts and the .cursor rules first. Boards for comparison are in references/ (desktop-1440, mobile-390, mobile-menu-390). Work only on this stage. First outline your plan in at most 6 bullets, then implement. When done, list the files you changed and anything that deviates from the spec.

Task: build the arrowhead cursor from DESIGN_SPEC.md section 7 using assets/cursor-arrow.svg.
- A client component mounted once. Active only when config.features.customCursor and (hover: hover) and (pointer: fine). Never on touch.
- Follow the pointer with zero lag: update position with gsap.quickTo or transform on pointermove (no easing on position). The tip of the arrow is the hotspot.
- Scale to 1.3 over a, button, [role=button], and any element with data-cursor="hover"; 0.88 while pressed; 180ms var(--ease-snappy).
- Hide when the pointer leaves the window. Keep the native cursor over text inputs, textareas and selectable text blocks marked data-cursor="text".
- Hide the native cursor only while the custom one is visible. pointer-events none, above everything, aria-hidden.
- Reduced motion: keep the cursor, drop the scale transition.

Acceptance: no lag, exact hotspot, correct hover and press scale, disappears on touch devices and outside the window.
