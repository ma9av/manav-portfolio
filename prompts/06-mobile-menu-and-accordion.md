# 06 Mobile menu and project accordion

Read DESIGN_SPEC.md, config/site.config.ts and the .cursor rules first. Boards for comparison are in references/ (desktop-1440, mobile-390, mobile-menu-390). Work only on this stage. First outline your plan in at most 6 bullets, then implement. When done, list the files you changed and anything that deviates from the spec.

Task: build the two mobile interactions from DESIGN_SPEC.md section 8, matching references/mobile-menu-390.dc.html.
1. MobileMenu: ink full-screen overlay, items from config.nav, Download resume button pinned at the bottom, GitHub and LinkedIn from config. Open: items stagger in (0.4s power3.out, 0.05 stagger). Close: faster reverse. Under reduced motion, just show and hide.
   Accessibility: button has aria-expanded and aria-controls, overlay is role="dialog" aria-modal="true" with an accessible name, focus moves in and is trapped, Esc closes, focus returns to the button, body scroll locked while open, link click closes and scrolls to the section. Focus ring is paper colored inside the overlay.
   Only rendered/active below 900px.
2. Projects accordion below 900px: each row is a <button> with aria-expanded, "+" and "-" indicator, one open at a time, first row open initially, preview area 120px tall inside the open row. Above 900px keep the desktop behavior (preview shows on hover and focus of a row).
No new dependencies.

Acceptance: usable with touch and keyboard at 390px, matches the menu board, no scroll bleed behind the overlay, no focus escaping.
