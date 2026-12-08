# Portfolio starter: tokens and CSS Modules

Covers stage 0 (setup, tokens, fonts) and the styling for stage 1 (static layout).
You write the markup and components; the CSS and class names below are the contract.
Not run in a browser yet: expect to adjust spacing once real content is in.

## Setup

    npx create-next-app@latest portfolio

Answer: TypeScript yes, ESLint yes, Tailwind NO, App Router yes, src/ directory no.
Then copy these files over the generated ones (replace app/globals.css and app/layout.tsx,
delete app/page.module.css and the default page content). GSAP comes later:

    npm i gsap @gsap/react      # stage 3

## Structure

    app/globals.css        tokens, reset, focus, reduced motion
    app/layout.tsx         Fraunces + Space Mono via next/font
    components/
      Section/             shared wrapper for About, Experience, Projects, Stack
      Hero/  Nav/  Row/  Stack/  Button/  Contact/

## Class contract (what each module expects in the markup)

| Module | Classes | Notes |
|---|---|---|
| Nav | nav, brand, links, link, resume, menuButton, bar | links hidden under 900px; menuButton hidden above |
| Hero | hero, copy, name, tagline, art, ticker | art is the SVG backdrop + photo; ticker is a sibling after hero |
| Section | section, head, number, title, flip | use the Section component; flip on Experience and Stack |
| Row | list, row, meta, role, project | project only on clickable rows |
| Stack | grid, group, groupTitle, list, chip | chip optional |
| Button | btn + ink or orange | works on a or button |
| Contact | contact, number, title, line, actions, links, footer | wrap "Say" and "hello." each in a span.line, with a space between |

## Decisions baked in

- Breakpoints: 900px (desktop layout), 1100px (hero goes side by side). Written literally because CSS variables don't work in media queries.
- Hover effects are wrapped in @media (hover: hover) so they never stick on touch screens. Pressed states (:active) work everywhere.
- Focus rings come from one global :focus-visible rule. On the dark mobile menu you'll need to override the outline color to paper.
- Entrance and scroll animation is deliberately not in these files; that is GSAP in stages 3 and 5.
- Not included yet: the shape components (stage 2), the menu overlay and project accordion (stage 6), the cursor (stage 7).
