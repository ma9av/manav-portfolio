# 04 Micro effects

Read DESIGN_SPEC.md, config/site.config.ts and the .cursor rules first. Boards for comparison are in references/ (desktop-1440, mobile-390, mobile-menu-390). Work only on this stage. First outline your plan in at most 6 bullets, then implement. When done, list the files you changed and anything that deviates from the spec.

Task: finish the snappy interactions in CSS (no JS), per DESIGN_SPEC.md section 6. Most of the starter modules already contain them; verify and complete.
- Nav links: squiggle underline grows on hover and focus.
- Project rows: translateX(8px), paper background, hard shadow plus 1px ink ring on hover and focus-visible; flat on press.
- Buttons (Resume pill, email, Download resume): lift with hard shadow on hover; flatten on press. Ink button uses orange shadow, orange button uses ink shadow.
- Stack items as optional chips (off by default, behind a prop).
- All hover effects inside @media (hover: hover). :active and :focus-visible always present. Tap targets at least 44px.
- Timing tokens only: var(--dur-fast), var(--dur-base), var(--ease-snappy).

Acceptance: every interactive element has hover, press and keyboard focus feedback. No hover effect fires after a tap on a touch device (check with device emulation). No layout shift on hover.
