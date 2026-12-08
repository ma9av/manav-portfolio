"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { site } from "@/config/site.config";
import styles from "./Cursor.module.css";

const cfg = site.motion.cursor;

// Elements that make the arrow grow.
const INTERACTIVE = 'a, button, [role="button"], [data-cursor="hover"]';
// Elements where the native cursor stays.
const TEXT = 'input, textarea, select, [contenteditable="true"], [data-cursor="text"]';

// The arrow tip sits at (1,1) of a 20 unit box drawn at cfg.size px.
const HOTSPOT = (1 / 20) * cfg.size;

const vars = {
  "--cursor-size": `${cfg.size}px`,
  "--cursor-hotspot": `${HOTSPOT}px`,
  "--cursor-hover-scale": cfg.hoverScale,
  "--cursor-press-scale": cfg.pressScale,
  "--cursor-duration": `${cfg.duration * 1000}ms`,
} as CSSProperties;

/*
 * Tail-less arrowhead for mouse and trackpad users. Position is written straight to the
 * transform on every pointer event, so there is no easing and no lag. It only mounts its
 * listeners for (hover: hover) and (pointer: fine), and it never exists on touch.
 */
export function Cursor() {
  const wrap = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!site.features.customCursor) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const root = document.documentElement;
    let teardown: (() => void) | undefined;

    const setVisible = (visible: boolean) => {
      if (!wrap.current) return;
      wrap.current.dataset.visible = String(visible);
      if (visible) root.dataset.customCursor = "on";
      else delete root.dataset.customCursor;
    };

    const setup = () => {
      const move = (event: PointerEvent) => {
        if (event.pointerType === "touch" || !wrap.current || !arrow.current) return;
        wrap.current.style.transform = `translate3d(${event.clientX - HOTSPOT}px, ${event.clientY - HOTSPOT}px, 0)`;
        const target = event.target instanceof Element ? event.target : null;
        const overText = !!target?.closest(TEXT);
        arrow.current.dataset.hover = String(!!target?.closest(INTERACTIVE));
        setVisible(!overText);
      };
      const down = (event: PointerEvent) => {
        if (event.pointerType !== "touch" && arrow.current) arrow.current.dataset.pressed = "true";
      };
      const up = () => {
        if (arrow.current) arrow.current.dataset.pressed = "false";
      };
      const leave = () => setVisible(false);

      document.addEventListener("pointermove", move);
      document.addEventListener("pointerdown", down);
      document.addEventListener("pointerup", up);
      document.addEventListener("pointercancel", up);
      document.documentElement.addEventListener("mouseleave", leave);
      window.addEventListener("blur", up);

      return () => {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerdown", down);
        document.removeEventListener("pointerup", up);
        document.removeEventListener("pointercancel", up);
        document.documentElement.removeEventListener("mouseleave", leave);
        window.removeEventListener("blur", up);
        setVisible(false);
      };
    };

    const sync = () => {
      teardown?.();
      teardown = mq.matches ? setup() : undefined;
    };
    sync();
    mq.addEventListener("change", sync);

    return () => {
      mq.removeEventListener("change", sync);
      teardown?.();
    };
  }, []);

  if (!site.features.customCursor) return null;

  return (
    <div ref={wrap} className={styles.cursor} style={vars} data-visible="false" aria-hidden="true">
      <div ref={arrow} className={styles.arrow} data-hover="false" data-pressed="false">
        <svg viewBox="0 0 20 20" width={cfg.size} height={cfg.size}>
          <path d="M1 1 L16 7 L9 9.5 L6.5 16.5 Z" className={styles.shape} />
        </svg>
      </div>
    </div>
  );
}
