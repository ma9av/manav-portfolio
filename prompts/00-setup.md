# 00 Setup

Read DESIGN_SPEC.md, config/site.config.ts and the .cursor rules first. Boards for comparison are in references/ (desktop-1440, mobile-390, mobile-menu-390). Work only on this stage. First outline your plan in at most 6 bullets, then implement. When done, list the files you changed and anything that deviates from the spec.

Task:
1. Create a Next.js app in this folder (App Router, TypeScript strict, ESLint, NO Tailwind, no src/ directory, import alias @/*).
2. Copy the contents of starter/ into the project: starter/app/globals.css and starter/app/layout.tsx replace the generated ones, starter/components/* goes into components/. Remove the default page styles and demo content.
3. Move config/site.config.ts into the project (keep the path config/site.config.ts). In app/layout.tsx, apply config.theme as CSS variables on <html> (paper, paperDark, ink, orange, orangeLight, shadowOffset) so they override the defaults in globals.css, and use config.meta for metadata.
4. Copy assets/ into public/assets/. Add placeholders public/photo.png is NOT required yet; the placeholder SVG covers it.
5. Replace app/page.tsx with a temporary test: two <Section> components (one plain, one flip) with placeholder text.
6. Install gsap and @gsap/react. Do not add anything else.

Acceptance: npm run dev compiles with no errors or warnings. Background is warm paper, headings are Fraunces, labels are Space Mono, and the flipped section's title is on the right at both 390px and 1440px.
