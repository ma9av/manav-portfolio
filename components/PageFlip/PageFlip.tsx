"use client";

import { useRef } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site.config";
import styles from "./PageFlip.module.css";

gsap.registerPlugin(useGSAP);

const cfg = site.motion.pageFlip;

type Props = {
  name: string;
  tag: string;
  onDone: () => void;
};

/*
 * One plain sheet of paper turns over the next page. A soft curl tip on the free
 * edge leads slightly so the turn feels bent, not rigid. No ruled lines, no strip seams.
 */
export function PageFlip({ name, tag, onDone }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const html = document.documentElement;
      html.dataset.bookOpen = "true";

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const el = (selector: string) => root.current!.querySelector(selector)!;
        const sheet = el("[data-sheet]");
        const curl = el("[data-curl]");
        const cast = el("[data-cast]");
        const dim = el("[data-dim]");
        const wash = el("[data-wash]");

        gsap.set([sheet, curl], {
          transformPerspective: cfg.perspective,
          transformOrigin: "left center",
        });

        const flipAt = cfg.cover * 0.25;
        const curlLead = cfg.curveLead;
        const tl = gsap.timeline({ onComplete: onDone });

        tl.fromTo(el("[data-under]"), { opacity: 0 }, { opacity: 1, duration: cfg.cover, ease: "power1.out" }, 0)
          .fromTo(dim, { opacity: 0 }, { opacity: 1, duration: cfg.cover, ease: "power1.out" }, 0)
          .fromTo(sheet, { rotateY: 0 }, { rotateY: cfg.angle, duration: cfg.duration, ease: cfg.ease }, flipAt)
          // Free edge leads so the sheet looks gently bent, not rigid.
          .fromTo(
            curl,
            { rotateY: 0 },
            { rotateY: cfg.angle - 22, duration: cfg.duration, ease: cfg.ease },
            flipAt - curlLead * 0.35
          )
          .fromTo(
            cast,
            { opacity: 0, scaleX: 1.05 },
            { opacity: cfg.castPeak, scaleX: 0.2, duration: cfg.duration * 0.48, ease: "power1.out" },
            flipAt
          )
          .to(
            cast,
            { opacity: 0, scaleX: 0.04, duration: cfg.duration * 0.52, ease: "power1.in" },
            flipAt + cfg.duration * 0.48
          )
          .to(dim, { opacity: 0, duration: cfg.wash, ease: "power1.in" }, `>-${cfg.wash}`)
          .to(wash, { opacity: 1, duration: cfg.wash, ease: "none" }, `>-${cfg.wash * 0.35}`);
      });

      return () => {
        mm.revert();
        delete html.dataset.bookOpen;
      };
    },
    { scope: root }
  );

  return createPortal(
    <div ref={root} className={styles.overlay} aria-hidden="true">
      <div className={styles.under} data-under>
        <div className={styles.destination}>
          <span className={styles.destLabel}>{site.projectPage.caseLabel}</span>
          <span className={styles.destName}>{name}</span>
          <span className={styles.destTag}>{tag}</span>
        </div>
        <div className={styles.cast} data-cast />
      </div>
      <div className={styles.dim} data-dim />
      <div className={styles.stage} style={{ perspective: `${cfg.perspective}px` }}>
        <div className={styles.sheet} data-sheet>
          <div className={styles.front} />
          <div className={styles.back} />
        </div>
        <div className={styles.curl} data-curl>
          <div className={styles.curlFace} />
        </div>
      </div>
      <div className={styles.wash} data-wash />
    </div>,
    document.body
  );
}
