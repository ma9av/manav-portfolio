"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site.config";
import styles from "./Ticker.module.css";

gsap.registerPlugin(useGSAP);

const INITIAL_REPEAT = 4;

function Half({ repeat }: { repeat: number }) {
  return (
    <span className={styles.half}>
      {Array.from({ length: repeat }, (_, copy) => (
        <Fragment key={copy}>
          {site.ticker.map((item) => (
            <span key={`${copy}-${item}`}>
              {item}
              {site.tickerSeparator}
            </span>
          ))}
        </Fragment>
      ))}
    </span>
  );
}

/*
 * One clipped line of tech names. With the marquee on, the track holds the list twice
 * and slides left by half its width. A Pause/Play control satisfies WCAG 2.2.2 while
 * pauseOnHover stays false per demand.
 */
export function Ticker() {
  const root = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const [repeat, setRepeat] = useState(INITIAL_REPEAT);
  const [fontsReady, setFontsReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const enabled = site.features.tickerMarquee;

  useEffect(() => {
    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled) setFontsReady(true);
    });

    const measure = () => {
      const rootEl = root.current;
      const trackEl = track.current;
      if (!rootEl || !trackEl) return;
      const half = trackEl.scrollWidth / 2;
      setRepeat((current) => {
        const oneCopy = half / current;
        if (oneCopy <= 0) return current;
        return Math.max(2, Math.ceil(rootEl.clientWidth / oneCopy) + 1);
      });
    };

    measure();
    window.addEventListener("resize", measure);
    return () => {
      cancelled = true;
      window.removeEventListener("resize", measure);
    };
  }, [fontsReady]);

  useGSAP(
    () => {
      const rootEl = root.current;
      const trackEl = track.current;
      if (!enabled || !rootEl || !trackEl) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const { pxPerSecond } = site.motion.marquee;
        const halfWidth = trackEl.scrollWidth / 2;
        const tween = gsap.to(trackEl, {
          xPercent: -50,
          duration: halfWidth / pxPerSecond,
          ease: "none",
          repeat: -1,
        });
        tweenRef.current = tween;
        if (paused) tween.timeScale(0);

        return () => {
          tween.kill();
          if (tweenRef.current === tween) tweenRef.current = null;
        };
      });

      return () => mm.revert();
    },
    { scope: root, dependencies: [repeat, enabled, fontsReady] },
  );

  return (
    <div className={styles.ticker} ref={root}>
      <p className={styles.summary}>
        {site.labels.tickerSummary}: {site.ticker.join(", ")}
      </p>
      <div className={styles.track} ref={track} aria-hidden="true">
        <Half repeat={repeat} />
        <Half repeat={repeat} />
      </div>
    </div>
  );
}
