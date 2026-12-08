"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { site } from "@/config/site.config";
import { BrandStar } from "@/components/BrandStar/BrandStar";
import navStyles from "@/components/Nav/Nav.module.css";
import styles from "./MobileMenu.module.css";

gsap.registerPlugin(useGSAP);

const MENU_ID = "mobile-menu";
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const MOTION_OK = "(prefers-reduced-motion: no-preference)";
const subscribeNever = () => () => {};

/*
 * Menu button plus the full-screen overlay (below 900px). The overlay is portalled to <body>
 * so it sits above everything, including the progress squiggle.
 */
export function MobileMenu() {
  // False on the server and during hydration, true afterwards, so the portal never mismatches.
  const mounted = useSyncExternalStore(subscribeNever, () => true, () => false);
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const overlay = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const closing = useRef(false);
  const closeTween = useRef<gsap.core.Tween | null>(null);

  useEffect(() => () => {
    closeTween.current?.kill();
  }, []);

  const lockPage = (locked: boolean) => {
    const root = document.documentElement;
    if (locked) root.dataset.menuOpen = "true";
    else delete root.dataset.menuOpen;
    const page = document.getElementById("top");
    if (page) page.inert = locked;
  };

  // Open: lock scroll, move focus in, trap Tab, close on Esc. Cleanup returns focus to the button.
  useEffect(() => {
    if (!open) return;
    lockPage(true);
    closeButton.current?.focus();

    const desktop = window.matchMedia("(min-width: 900px)");
    const onResize = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", onResize);

    const triggerButton = button.current;
    return () => {
      desktop.removeEventListener("change", onResize);
      lockPage(false);
      triggerButton?.focus({ preventScroll: true });
    };
  }, [open]);

  // Items stagger in. Reduced motion shows the overlay with no animation.
  useGSAP(
    () => {
      if (!open || !overlay.current) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const { menu } = site.motion;
        gsap.fromTo(
          "[data-menu-item]",
          { autoAlpha: 0, y: menu.itemOffset },
          { autoAlpha: 1, y: 0, duration: menu.duration, ease: menu.ease, stagger: menu.stagger, clearProps: "transform" },
        );
      });
      // A previous animated close can leave items faded out; reduced motion must show them at rest.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-menu-item]", { clearProps: "opacity,visibility,transform" });
      });
      return () => mm.revert();
    },
    { scope: overlay, dependencies: [open, mounted] },
  );

  // Close is faster than open. afterClose runs once the overlay is gone and scroll is unlocked.
  const requestClose = (afterClose?: () => void) => {
    if (closing.current) return;
    closing.current = true;

    const finish = () => {
      lockPage(false);
      setOpen(false);
      closing.current = false;
      afterClose?.();
    };

    if (!window.matchMedia(MOTION_OK).matches) {
      finish();
      return;
    }
    const { menu } = site.motion;
    closeTween.current = gsap.to("[data-menu-item]", {
      autoAlpha: 0,
      y: menu.itemOffset / 2,
      duration: menu.closeDuration,
      ease: menu.ease,
      stagger: menu.closeStagger,
      onComplete: finish,
    });
  };

  const onLinkClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    requestClose(() => {
      document.getElementById(id)?.scrollIntoView();
      window.history.replaceState(null, "", `#${id}`);
    });
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.preventDefault();
      requestClose();
      return;
    }
    if (event.key !== "Tab" || !overlay.current) return;
    const items = Array.from(overlay.current.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  return (
    <>
      <button
        ref={button}
        className={navStyles.menuButton}
        type="button"
        aria-label={site.labels.openMenu}
        aria-expanded={open}
        aria-controls={MENU_ID}
        onClick={() => setOpen(true)}
      >
        <span className={navStyles.bar} aria-hidden="true" />
        <span className={navStyles.bar} aria-hidden="true" />
      </button>

      {mounted &&
        createPortal(
          <div
            ref={overlay}
            id={MENU_ID}
            className={styles.overlay}
            role="dialog"
            aria-modal="true"
            aria-label={site.labels.menuLabel}
            hidden={!open}
            onKeyDown={onKeyDown}
          >
            <div className={styles.top}>
              <BrandStar onClick={() => requestClose()} />
              <button
                ref={closeButton}
                className={styles.close}
                type="button"
                aria-label={site.labels.closeMenu}
                onClick={() => requestClose()}
              >
                <span aria-hidden="true">{site.labels.closeGlyph}</span>
              </button>
            </div>

            <ul className={styles.list}>
              {site.nav.map((item) => (
                <li key={item.id} data-menu-item>
                  <a className={styles.row} href={`#${item.id}`} onClick={(event) => onLinkClick(event, item.id)}>
                    <span className={styles.number}>{item.number}</span>
                    <span className={styles.title}>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className={styles.bottom} data-menu-item>
              <a className={styles.resume} href={site.person.resume} download>
                {site.labels.downloadResume}
              </a>
              <ul className={styles.social}>
                {site.contact.links.map((link) => (
                  <li key={link.label}>
                    <a className={styles.socialLink} href={link.href}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
