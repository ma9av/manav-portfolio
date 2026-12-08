import type { ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "orange" | "ink" | "outline" | "green";

type Props = {
  href: string;
  variant: Variant;
  size?: "regular" | "compact";
  children: ReactNode;
  download?: boolean;
  newTab?: boolean; // opens in a new tab, with rel set for safety
  ariaLabel?: string;
  className?: string;
};

export function Button({ href, variant, size = "regular", children, download, newTab, ariaLabel, className }: Props) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(" ");
  return (
    <a
      className={classes}
      href={href}
      download={download}
      aria-label={ariaLabel}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}
