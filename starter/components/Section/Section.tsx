import type { ReactNode } from "react";
import s from "./Section.module.css";

type Props = {
  id: string;
  number: string;
  title: string;
  flip?: boolean;
  children: ReactNode;
};

// Usage: <Section id="experience" number="02" title="Experience" flip>...</Section>
// Alternate: About (no flip), Experience (flip), Projects (no flip), Stack (flip).
export default function Section({ id, number, title, flip = false, children }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`${s.section} ${flip ? s.flip : ""}`}
    >
      <header className={s.head}>
        <span className={s.number}>{number}</span>
        <h2 id={`${id}-title`} className={s.title}>{title}</h2>
      </header>
      <div>{children}</div>
    </section>
  );
}
