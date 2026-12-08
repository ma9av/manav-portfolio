"use client";

import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site.config";

gsap.registerPlugin(useGSAP);

const cfg = site.motion.reveal;

// The case study page settles in after the book transition. Elements marked data-enter rise and fade in.
export function ProjectEnter({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-enter]", {
          y: cfg.bodyOffset,
          opacity: 0,
          duration: cfg.duration,
          ease: cfg.ease,
          stagger: site.motion.entrance.stagger * 0.6,
        });
      });
      return () => mm.revert();
    },
    { scope: root }
  );

  return <div ref={root}>{children}</div>;
}
