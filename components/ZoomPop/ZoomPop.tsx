"use client";

import { useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site.config";
import styles from "./ZoomPop.module.css";

gsap.registerPlugin(useGSAP);

const cfg = site.motion.zoomPop;

type Props = {
  title: string;
  meta: string;
  onDone: () => void;
};

/*
 * Experience transition: the current view zooms out, then the next page pops in
 * with a short overshoot snap (Barba/GSAP zoom-out + elastic pop pattern).
 * Only transform and opacity. Reduced motion skips the overlay and navigates.
 */
export function ZoomPop({ title, meta, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const html = document.documentElement;
      html.dataset.zoomPop = "true";

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = (selector: string) => root.current!.querySelector(selector)!;
        const outgoing = el("[data-out]");
        const incoming = el("[data-in]");
        const wash = el("[data-wash]");

        gsap.set(outgoing, { scale: 1, opacity: 1 });
        gsap.set(incoming, { scale: cfg.inFromScale, opacity: 0 });

        const tl = gsap.timeline({ onComplete: onDone });

        tl.to(outgoing, {
          scale: cfg.outScale,
          opacity: 0.35,
          duration: cfg.outDuration,
          ease: cfg.outEase,
        })
          .to(
            incoming,
            {
              scale: cfg.inPeakScale,
              opacity: 1,
              duration: cfg.inDuration,
              ease: cfg.inEase,
            },
            `-=${cfg.overlap}`
          )
          .to(incoming, {
            scale: 1,
            duration: cfg.snapDuration,
            ease: cfg.snapEase,
          })
          .to(wash, { opacity: 1, duration: cfg.wash, ease: "none" }, `>-${cfg.wash * 0.4}`);
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        onDone();
      });

      return () => {
        mm.revert();
        delete html.dataset.zoomPop;
      };
    },
    { scope: root }
  );

  return createPortal(
    <div ref={root} className={styles.overlay} aria-hidden="true">
      <div className={styles.outgoing} data-out>
        <span className={styles.label}>{site.experiencePage.leavingLabel}</span>
      </div>
      <div className={styles.incoming} data-in>
        <span className={styles.label}>{site.experiencePage.roleLabel}</span>
        <span className={styles.title}>{title}</span>
        <span className={styles.meta}>{meta}</span>
      </div>
      <div className={styles.wash} data-wash />
    </div>,
    document.body
  );
}
