"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site.config";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/*
 * <main> plus the section reveals. Titles slide in from their own side, the content under
 * them rises and fades in, once, when the section reaches the trigger line. Everything is
 * visible in the server markup and animated FROM there, so no JS or reduced motion means
 * a plain readable page.
 */
export function ScrollMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const main = root.current;
      if (!main) return;

      const mm = gsap.matchMedia();
      const { reveal } = site.motion;

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (!site.motion.scrollReveal) return;

        gsap.utils.toArray<HTMLElement>("[data-reveal]", main).forEach((section) => {
          const title = section.querySelector("[data-reveal-title]");
          const body = section.querySelector("[data-reveal-body]");
          const fromRight = section.dataset.revealSide === "right";

          const tl = gsap.timeline({
            defaults: { duration: reveal.duration, ease: reveal.ease },
            scrollTrigger: { trigger: section, start: reveal.start, once: true },
          });
          if (title) tl.from(title, { x: (fromRight ? 1 : -1) * reveal.titleOffset, autoAlpha: 0 }, 0);
          if (body) tl.from(body, { y: reveal.bodyOffset, autoAlpha: 0 }, 0);
        });
      });

      // Web fonts change the page height, so trigger positions are measured again once they load.
      let cancelled = false;
      document.fonts.ready.then(() => {
        if (!cancelled) ScrollTrigger.refresh();
      });

      return () => {
        cancelled = true;
        mm.revert();
      };
    },
    { scope: root },
  );

  return <main ref={root}>{children}</main>;
}
