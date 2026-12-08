import type { CSSProperties, MouseEventHandler } from "react";
import { site } from "@/config/site.config";
import styles from "./BrandStar.module.css";

const cfg = site.motion.brandStar;

type Props = {
  href?: string; // home uses #top; other pages use /
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  className?: string;
};

// Rotating orange star that replaces the name in every page header.
export function BrandStar({ href = "#top", onClick, className }: Props) {
  const vars = {
    "--star-size": `${cfg.size}px`,
    "--star-spin": `${cfg.spinSeconds}s`,
  } as CSSProperties;

  return (
    <a
      href={href}
      className={[styles.brand, className].filter(Boolean).join(" ")}
      style={vars}
      aria-label={site.labels.homeBrand}
      data-cursor="hover"
      onClick={onClick}
    >
      <svg className={styles.star} viewBox="0 0 24 24" width={cfg.size} height={cfg.size} aria-hidden="true">
        <path d="M12 2.2 14.7 9l7.3.7-5.5 4.8 1.7 7.1L12 17.8 5.8 21.6l1.7-7.1L2 9.7 9.3 9z" />
      </svg>
    </a>
  );
}
