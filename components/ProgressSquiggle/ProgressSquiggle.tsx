"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site.config";
import styles from "./ProgressSquiggle.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const cfg = site.motion.progressSquiggle;

const cssVars = {
  "--sq-top": `${cfg.topInset}px`,
  "--sq-bottom": `${cfg.bottomInset}px`,
  "--sq-right-desktop": `${cfg.rightDesktop}px`,
  "--sq-right-mobile": `${cfg.rightMobile}px`,
  "--sq-width-desktop": `${cfg.widthDesktop}px`,
  "--sq-width-mobile": `${cfg.widthMobile}px`,
} as CSSProperties;

/*
 * Vertical wave: quadratic segments, one half wavelength each, the T command mirrors the
 * control point so the curve alternates sides. A quad's peak is half its control offset,
 * so the control offset is amplitude * 2.
 */
function buildPath(height: number, width: number, amplitude: number): string {
  const centre = width / 2;
  const half = cfg.wavelength / 2;
  const segments = Math.ceil(height / half);
  let d = `M${centre} 0 Q${centre + amplitude * 2} ${half / 2} ${centre} ${half}`;
  for (let i = 2; i <= segments; i += 1) d += ` T${centre} ${i * half}`;
  return d;
}

export function ProgressSquiggle() {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [size, setSize] = useState<{ height: number; mobile: boolean } | null>(null);

  // Measure on mount and on resize; the path is rebuilt from these numbers.
  useEffect(() => {
    if (!cfg.enabled) return;
    const mq = window.matchMedia("(max-width: 899px)");
    const measure = () =>
      setSize({ height: Math.max(0, window.innerHeight - cfg.topInset - cfg.bottomInset), mobile: mq.matches });
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useGSAP(
    () => {
      const target = path.current;
      if (!target || !size) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // GSAP rounds a tweened stroke-dashoffset to whole numbers, which turns the 1 to 0 range into
        // an on/off switch. So GSAP scrubs a plain number and we write the exact value ourselves.
        const progress = { offset: 1 };
        const write = () => {
          target.style.strokeDashoffset = String(progress.offset);
        };
        gsap.fromTo(
          progress,
          { offset: 1 },
          {
            offset: 0,
            ease: "none",
            onUpdate: write,
            scrollTrigger: { trigger: document.body, start: "top top", end: "bottom bottom", scrub: cfg.scrub },
          },
        );
        write();
        return () => {
          target.style.strokeDashoffset = "";
        };
      });
      return () => mm.revert();
    },
    { scope: svg, dependencies: [size?.height, size?.mobile] },
  );

  if (!cfg.enabled || !size || size.height === 0) return null;

  const width = size.mobile ? cfg.widthMobile : cfg.widthDesktop;
  const amplitude = size.mobile ? cfg.amplitudeMobile : cfg.amplitudeDesktop;

  return (
    <svg
      ref={svg}
      className={styles.squiggle}
      style={cssVars}
      width={width}
      height={size.height}
      viewBox={`0 0 ${width} ${size.height}`}
      aria-hidden="true"
      focusable="false"
    >
      <path
        ref={path}
        className={styles.line}
        d={buildPath(size.height, width, amplitude)}
        pathLength={1}
        strokeWidth={cfg.stroke}
      />
    </svg>
  );
}
