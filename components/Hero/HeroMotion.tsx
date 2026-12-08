"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site.config";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Props = {
  className: string;
  labelledBy: string;
  style: CSSProperties;
  children: ReactNode;
};

const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/*
 * Hero section plus its motion. The markup is rendered by the server and is fully visible;
 * every tween here animates FROM that visible state, so nothing is hidden without JS and
 * reduced motion simply never starts these tweens.
 */
export function HeroMotion({ className, labelledBy, style, children }: Props) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const hero = root.current;
      if (!hero) return;

      const { entrance, parallax, drift, pieces } = site.motion;
      const art = hero.querySelector<HTMLElement>("[data-art]");
      const photo = hero.querySelector<SVGElement | HTMLElement>("[data-photo]");
      const texts = hero.querySelectorAll("[data-hero-text]");

      const parts = pieces.map((config) => ({
        config,
        piece: hero.querySelector<SVGGElement>(`[data-piece="${config.id}"]`),
        shadow: hero.querySelector<SVGGElement>(`[data-shadow="${config.id}"]`),
        wrapper: hero.querySelector<SVGGElement>(`[data-drift="${config.id}"]`),
      }));

      let introDone = false;
      const mm = gsap.matchMedia();

      // Entrance: bouncy, plays once. Text and pieces start together, whole sequence under 2s.
      mm.add(MOTION_OK, () => {
        const unitsPerPx = art ? 320 / art.clientWidth : 1;
        const stagger = entrance.stagger;
        const window60 = entrance.photo.startAt * (pieces.length - 1) * stagger;

        const tl = gsap.timeline({
          defaults: { ease: entrance.ease, duration: entrance.duration },
          onComplete: () => {
            introDone = true;
          },
        });

        tl.from(
          texts,
          { y: entrance.text.fromY, autoAlpha: 0, duration: entrance.text.duration, ease: entrance.text.ease, stagger },
          0,
        );

        parts.forEach(({ config, piece, shadow }, index) => {
          if (!piece) return;
          const start = index * stagger;
          tl.from(
            piece,
            {
              x: config.from.x,
              y: config.from.y,
              rotation: config.from.rotation,
              autoAlpha: 0,
              svgOrigin: `${config.origin.x} ${config.origin.y}`,
            },
            start,
          );
          if (shadow) {
            tl.from(
              shadow,
              { x: 0, y: 0, duration: entrance.shadow.duration, ease: "power2.out" },
              start + entrance.shadow.startAt * entrance.duration,
            );
          }
        });

        if (photo) {
          // The placeholder lives in SVG units, the real photo in pixels.
          const fromY = photo instanceof SVGElement ? entrance.photo.fromY * unitsPerPx : entrance.photo.fromY;
          tl.from(photo, { y: fromY, autoAlpha: 0 }, window60);
        }
      });

      // Scroll drift: pieces move apart while the hero leaves. Wrapper groups only, the photo stays put.
      mm.add(`${MOTION_OK} and (min-width: ${drift.minWidth}px)`, () => {
        if (!site.features.scrollDrift) return;
        parts.forEach(({ config, wrapper }) => {
          if (!wrapper) return;
          gsap.to(wrapper, {
            x: config.drift.x,
            y: config.drift.y,
            ease: "none",
            scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: drift.scrub },
          });
        });
      });

      // Pointer parallax: fine pointers only, after the intro. Applied to the pieces themselves.
      mm.add(`${MOTION_OK} and ${FINE_POINTER}`, () => {
        if (!site.features.pointerParallax) return;

        const move = (event: PointerEvent) => {
          if (!introDone || !art) return;
          const rect = hero.getBoundingClientRect();
          const nx = gsap.utils.clamp(-1, 1, ((event.clientX - rect.left) / rect.width) * 2 - 1);
          const ny = gsap.utils.clamp(-1, 1, ((event.clientY - rect.top) / rect.height) * 2 - 1);
          const unitsPerPx = 320 / art.clientWidth;
          const tween = { duration: parallax.duration, ease: parallax.ease, overwrite: "auto" as const };

          parts.forEach(({ config, piece, shadow }) => {
            if (piece) gsap.to(piece, { x: nx * config.depth * unitsPerPx, y: ny * config.depth * unitsPerPx, ...tween });
            if (shadow) {
              gsap.to(shadow, {
                x: parallax.shadowBase - nx * parallax.shadowRange,
                y: parallax.shadowBase - ny * parallax.shadowRange,
                ...tween,
              });
            }
          });
        };

        const reset = () => {
          const tween = { duration: parallax.duration, ease: parallax.ease, overwrite: "auto" as const };
          parts.forEach(({ piece, shadow }) => {
            if (piece) gsap.to(piece, { x: 0, y: 0, ...tween });
            if (shadow) gsap.to(shadow, { x: parallax.shadowBase, y: parallax.shadowBase, ...tween });
          });
        };

        hero.addEventListener("pointermove", move);
        hero.addEventListener("pointerleave", reset);
        return () => {
          hero.removeEventListener("pointermove", move);
          hero.removeEventListener("pointerleave", reset);
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} className={className} aria-labelledby={labelledBy} style={style}>
      {children}
    </section>
  );
}
