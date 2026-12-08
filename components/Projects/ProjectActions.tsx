"use client";

import { useState, type MouseEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { site, type Project } from "@/config/site.config";
import { Button } from "@/components/Button/Button";
import { PageFlip } from "@/components/PageFlip/PageFlip";
import { ArrowUpRightIcon, BookIcon } from "@/components/Icons/Icons";
import buttonStyles from "@/components/Button/Button.module.css";
import styles from "./ProjectActions.module.css";

const ui = site.projectsUi;

type Props = { project: Project };

// Visit opens the live site when a URL exists. View turns a paper page into the case study.
export function ProjectActions({ project }: Props) {
  const router = useRouter();
  const [opening, setOpening] = useState(false);
  const href = `${site.projectPage.basePath}/${project.slug}`;

  const handleView = (event: MouseEvent<HTMLAnchorElement>) => {
    const modified = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (modified || reduced || opening) return;
    event.preventDefault();
    setOpening(true);
  };

  const viewClasses = [buttonStyles.button, buttonStyles.orange, styles.iconButton].join(" ");

  return (
    <div className={styles.actions}>
      {project.visitUrl ? (
        <Button
          href={project.visitUrl}
          variant="green"
          newTab
          ariaLabel={`${ui.visitAria} ${project.name}`}
          className={styles.iconButton}
        >
          <ArrowUpRightIcon size={18} />
        </Button>
      ) : null}
      <Link
        className={viewClasses}
        href={href}
        onClick={handleView}
        aria-label={`${ui.viewAria} ${project.name}`}
        aria-busy={opening || undefined}
      >
        <BookIcon size={18} />
      </Link>
      {opening && <PageFlip name={project.name} tag={project.tag} onDone={() => router.push(href)} />}
    </div>
  );
}
