# Cursor kit: Manav portfolio

Everything needed to build the site in Cursor so it matches the boards on desktop and mobile.

## What is in here

    DESIGN_SPEC.md              exact sizes, tokens, layout, motion, cursor, menu, a11y, pinned values (source of truth)
    config/site.config.ts       all copy, links, colors and motion numbers (how you configure the site)
    .cursor/rules/portfolio.mdc always-on rules for Cursor
    assets/                     hero-backdrop.svg, photo-placeholder.svg, cursor-arrow.svg, squiggle-underline.svg, favicon.svg
    references/                 the three boards as HTML (desktop 1440, mobile 390, mobile menu 390): to read, not to run
    starter/                    tokens, fonts and CSS Modules per section (only for the staged route)
    prompts/MASTER-one-shot.md  the one-shot prompt, with Part A and Part B and repair prompts
    prompts/00 to 09            one prompt per stage (only for the staged route)

## Pick one route

### Route 1: one-shot (fast)

Copy INTO THE ROOT of your Next.js project (not into a subfolder like cursor-kit/):

    .cursor/            yes
    DESIGN_SPEC.md      yes
    config/             yes
    assets/             yes
    references/         yes
    starter/            NO
    prompts/            NO (open MASTER-one-shot.md and paste from it)

Copy all of the "yes" items or none of them. The rules file points at DESIGN_SPEC.md and references/; if you copy the rules without them, Cursor is told to follow the chat brief instead, but you lose the boards as a check.

Then paste Part A of prompts/MASTER-one-shot.md, check it, then Part B.

### Route 2: staged (more control, better for learning)

Copy everything including starter/ and prompts/ into the project root, then paste prompts/00-setup.md through 09 in order, one chat and one git branch per stage. Do not use the master prompt in this route.

## What your project root should look like before the first paste

    my-portfolio/
      .cursor/rules/portfolio.mdc
      app/            (from create-next-app)
      config/site.config.ts
      assets/
      references/
      DESIGN_SPEC.md
      package.json ...

Your photo (photo.png), resume.pdf and og.png go in /public later. Nothing breaks without them: a gray placeholder renders in the photo frame.

## How to run each stage (keeps you in control)

1. Read the plan Cursor gives before it builds. Correct it if it drifts from the spec.
2. Check at 390px, 1000px and 1440px next to the boards before moving on.
3. If something is off, name the spec line it breaks ("DESIGN_SPEC 11, hero 1100px and up: art bottom should be 161px"). Do not re-prompt vaguely.
4. Ask "explain what you changed in 5 bullets" after the motion and menu stages so you learn the GSAP and accessibility parts.

## Configure without touching components

Edit config/site.config.ts: text, links, projects, stack, colors (theme), photo and resume paths, entrance motion numbers, each backdrop piece's start offset, pointer depth and scroll drift, hero art offsets, marquee speed, progress squiggle settings, and feature toggles.

## Things to know

- The boards are wireframes. Cursor will get close on the first pass, not pixel-perfect.
- Between 900px and 1100px the desktop sections apply but the hero stays stacked (see DESIGN_SPEC section 11).
- Fonts load through next/font and need a network connection on the first build.
- Keep the .cursor rule file. It stops Cursor from adding Tailwind, three.js or extra libraries.
- Not run in Cursor by me: expect some tuning.
