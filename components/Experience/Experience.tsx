"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { site, type Experience as ExperienceItem } from "@/config/site.config";
import { Section } from "@/components/Section/Section";
import { ZoomPop } from "@/components/ZoomPop/ZoomPop";
import styles from "./Experience.module.css";

const ui = site.experiencePage;

function ExperienceRow({
  row,
  opening,
  onOpen,
}: {
  row: ExperienceItem;
  opening: boolean;
  onOpen: () => void;
}) {
  const href = `${ui.basePath}/${row.slug}`;

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (modified || reduced || opening) return;
    event.preventDefault();
    onOpen();
  };

  return (
    <li className={styles.row}>
      <Link
        className={styles.link}
        href={href}
        onClick={handleClick}
        aria-label={`${ui.openAria} ${row.company}`}
        aria-busy={opening || undefined}
        data-cursor="hover"
      >
        <span className={styles.dates}>{row.dates}</span>
        <span className={styles.role}>{row.role}</span>
        <span className={styles.company}>{row.company}</span>
        <span className={styles.view} aria-hidden="true">
          {ui.viewLabel}
        </span>
      </Link>
    </li>
  );
}

export function Experience() {
  const item = site.nav.find((entry) => entry.id === "experience")!;
  const router = useRouter();
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const active = site.experience.find((row) => row.slug === activeSlug) ?? null;

  return (
    <Section id={item.id} number={item.number} title={item.label} flipped>
      <ol className={styles.list}>
        {site.experience.map((row) => (
          <ExperienceRow
            key={row.slug}
            row={row}
            opening={activeSlug === row.slug}
            onOpen={() => setActiveSlug(row.slug)}
          />
        ))}
      </ol>
      {active ? (
        <ZoomPop
          title={active.company}
          meta={`${active.role} · ${active.dates}`}
          onDone={() => router.push(`${ui.basePath}/${active.slug}`)}
        />
      ) : null}
    </Section>
  );
}
