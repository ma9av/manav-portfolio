# 01 Static layout (no animation)

Read DESIGN_SPEC.md, config/site.config.ts and the .cursor rules first. Boards for comparison are in references/ (desktop-1440, mobile-390, mobile-menu-390). Work only on this stage. First outline your plan in at most 6 bullets, then implement. When done, list the files you changed and anything that deviates from the spec.

Task: build the full static page in app/page.tsx using components in components/. Everything reads from config.
Order: Nav, Hero (name, tagline, a plain gray box where the art will go), Ticker, About, Experience, Projects, Stack, Contact, Footer.
- Use the Section component for About (no flip), Experience (flip), Projects (no flip), Stack (flip). Contact is its own component.
- Reuse the CSS modules from the starter. Adjust them until the page matches the boards exactly: sizes, paddings, gaps, borders, letter-spacing, the alternation, the 4-column skill boxes, the 3-column stack, the stacked rows on mobile.
- Nav: desktop links plus Resume pill; on mobile only the two-bar menu button (not wired yet).
- Projects: render rows as buttons; first row shows the 220px dashed preview area on desktop (static for now).
- Contact: "Say" and "hello." each in a span with the line class so it stacks on mobile and sits on one line on desktop.
- Use real semantic elements: header, nav, main, section, footer; links are <a>, actions are <button>.
- No animation, no cursor, no photo yet.

Acceptance: at 1440px and 390px the page matches the boards at rest. Nothing overflows horizontally. Tab order is logical.

Hero responsive behavior at 900 and 1100px is in DESIGN_SPEC.md section 11. Follow it exactly.
