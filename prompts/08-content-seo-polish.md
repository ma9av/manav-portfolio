# 08 Content, SEO and polish

Read DESIGN_SPEC.md, config/site.config.ts and the .cursor rules first. Boards for comparison are in references/ (desktop-1440, mobile-390, mobile-menu-390). Work only on this stage. First outline your plan in at most 6 bullets, then implement. When done, list the files you changed and anything that deviates from the spec.

Task:
1. Wire the real assets: /public/photo.png, /public/resume.pdf (Resume and Download resume links use download), /public/og.png, favicon from assets/favicon.svg (app/icon.svg).
2. Metadata from config.meta: title, description, canonical, Open Graph and Twitter cards, theme-color paper. Add a Person JSON-LD block (name, role, url, sameAs from config links). Add robots and sitemap.
3. Accessibility pass: landmarks, one h1, heading order, aria labels on icon-only buttons, color contrast, focus order, skip link to main.
4. Performance pass: fonts via next/font, photo sizes, no unused CSS or JS, no layout shift. Report bundle size for the home route.
5. Reduced motion audit: turn it on and confirm a fully static, fully readable page.
6. Replace remaining [BRACKET] placeholders only if I provide the text; list the ones still open.

Acceptance: Lighthouse mobile: performance 90+, accessibility 100, best practices 100, SEO 100. No console errors or hydration warnings.
