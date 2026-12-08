# DESIGN.md  (single source of truth for this project's look)

## Brief
- Subject / product: Manav Panchal portfolio, full-stack developer in Gujarat
- Audience: hiring managers and founders reviewing a developer's work
- The page's one job (single primary action): convince a visitor Manav can own a product end to end, then reach out
- Format: web page
- User demands that override defaults (verbatim):
  - Plain paper page flip, no ruled lines, matching the site's plain paper UI
  - Page flip slightly curved and natural, not a rigid flat plane
  - Page flip visible and stronger than the earlier subtle version
  - Project previews: description left, icon-only Visit (green) and View (orange) buttons right
  - Case study pages with horizontal scroll photo strip
  - Stack: Next.js App Router, CSS Modules, GSAP, no Tailwind
  - Mobile first; breakpoints 900px and 1100px
  - Content and colors from config/site.config.ts
  - Use assets/manav.png (optimized) as the hero portrait instead of the avatar placeholder
  - Hero portrait vertically centered (not bottom-aligned) and larger so it complements the page
  - Attach resume PDF wherever resume is linked
  - Extract concise resume facts only, do not overload
  - Experience hover underline, clickable rows
  - Experience detail pages with project-like UI
  - Experience transition: current page zooms out, next pops and snaps

## References (one line each: file, what to take from it)
- references/desktop-1440.dc.html and mobile-390.dc.html: section rhythm, flipped titles, paper/ink language

## Tokens
### Colour (name, hex, role). 5 to 7 total. Accent <= 10% of visual weight.
| name | hex | role |
|---|---|---|
| paper | #ECEAE4 | background (about 60%) |
| paper-dark | #D9D5C9 | surface / secondary (about 30%) |
| ink | #111111 | text |
| muted | #8C897F | muted text / photo gray |
| orange | #FF5A1F | accent (primary actions) |
| green | #1F4D3A | secondary action (phone, Visit) |

### Type
- Display face + role: Fraunces 400/600, headlines and names
- Body face + role: Space Mono 400, labels, nav, meta
- Scale ratio and sizes: 13 / 16 / 22 / 32 / 48 / 72 / clamp hero
- Line-height: body ~1.4 to 1.45, headings 1.05 to 1.3
- Max line length: ~54ch in project summaries, ~62ch on case study overview

### Space and shape
- Spacing scale (4px base): 8, 12, 16, 20, 24, 28, 32, 40, 48, 64
- Radii: 8px (captions), 12px (previews, gallery, icon buttons), 999px (pills)
- Shadows: hard offset 6px ink (hover lift only)
- Borders: 1px ink rules between sections and rows

### Motion
- Duration tokens: feedback 180-200ms, UI 180-280ms, entrance ~0.7-0.9s, page flip ~1.05s
- Easing: cubic-bezier(.2,.8,.2,1) for UI; power2/power3 for GSAP; entrance may use back.out
- The one signature moment: paper page flip into project case studies; zoom-out then pop/snap into experience pages

## Layout concept
- Archetype: editorial paper portfolio with side section titles
- Signature move: the site is a paperbook; View turns a plain page into the case study
- Deliberate asymmetry: flipped Experience/Stack titles on the right; hero art cluster
- Section order: Hero, About, Experience, Projects, Stack, Contact

## Content rules
- Headline claim: Manav builds platforms end to end from Gujarat
- Real product/people/imagery: Localbima, Polix, Teksynk; Manav portrait cutout in hero art
- Banned phrases: transform your workflow, elevate, seamless, unlock, next-gen

## Fidelity checklist (only if a reference exists)
- [x] Palette from site theme
- [x] Same layout archetype and density as boards
- [x] Signature move: paper page flip
- [x] Copy stays specific to Manav's work
