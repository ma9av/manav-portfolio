import type { ReactNode } from "react";
import styles from "./Section.module.css";

type Props = {
  id: string;
  number: string;
  title: string;
  /** Title on the right, right aligned (Experience and Stack). */
  flipped?: boolean;
  children: ReactNode;
};

export function Section({ id, number, title, flipped = false, children }: Props) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={`${styles.section} ${flipped ? styles.flipped : ""}`}
      data-reveal
      data-reveal-side={flipped ? "right" : "left"}
    >
      <div className={styles.head} data-reveal-title>
        <span className={styles.number}>{number}</span>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
      </div>
      <div className={styles.body} data-reveal-body>
        {children}
      </div>
    </section>
  );
}
