# 09 Final QA and deploy

Read DESIGN_SPEC.md, config/site.config.ts and the .cursor rules first. Boards for comparison are in references/ (desktop-1440, mobile-390, mobile-menu-390). Work only on this stage. First outline your plan in at most 6 bullets, then implement. When done, list the files you changed and anything that deviates from the spec.

Task:
1. Compare the built page with the boards at 390, 768 and 1440 widths. List every visible difference (size, spacing, alignment, alternation, hero composition). Fix the ones that are mistakes; list the ones that are intentional.
2. Test: keyboard only, touch emulation (no stuck hover), reduced motion, slow 4G throttling, and a window resize across 900px and 1100px with no layout break.
3. Do not add Playwright or any test dependency without asking me.
4. Prepare for Vercel: confirm npm run build passes with no warnings, add .env.example if needed, and write DEPLOY.md with the steps to connect the repo and set the domain.

Acceptance: build is clean, QA list has no open mistakes, DEPLOY.md exists.
