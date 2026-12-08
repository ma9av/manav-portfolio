"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site.config";
import { Section } from "@/components/Section/Section";
import { ProjectActions } from "./ProjectActions";
import styles from "./Projects.module.css";

const ui = site.projectsUi;

function pad(index: number) {
  return String(index + 1).padStart(2, "0");
}

function DesktopRow({ project, index }: { project: (typeof site.projects)[number]; index: number }) {
  const content = (
    <>
      <span className={styles.number}>{pad(index)}</span>
      <span className={styles.name}>{project.name}</span>
      <span className={styles.tag}>{project.tag}</span>
    </>
  );
  const caseHref = `${site.projectPage.basePath}/${project.slug}`;
  // Rows without a live URL still link to the case study so touch users can open them.
  return project.url ? (
    <a className={styles.desktopRow} href={project.url} data-cursor="hover">
      {content}
    </a>
  ) : (
    <Link className={styles.desktopRow} href={caseHref} data-cursor="hover">
      {content}
    </Link>
  );
}

function PreviewThumb({ project }: { project: (typeof site.projects)[number] }) {
  const photo = project.details.gallery.find((entry) => entry.src);
  if (!photo?.src) return null;
  return (
    <div className={styles.thumb}>
      <Image src={photo.src} alt={photo.alt} fill sizes="160px" className={styles.thumbImage} />
    </div>
  );
}

export function Projects() {
  const item = site.nav.find((entry) => entry.id === "projects")!;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id={item.id} number={item.number} title={item.label}>
      <ul className={styles.list}>
        {site.projects.map((project, index) => {
          const open = openIndex === index;
          const isDefault = Boolean(project.showPreviewOnDesktop);
          const panelId = `project-panel-${index}`;
          return (
            <li key={index} className={`${styles.item} ${isDefault ? styles.itemDefault : styles.itemPopover}`}>
              {/* Desktop: description on the left, icon buttons on the right.
                  Hovering another row moves the open preview under that row. */}
              <DesktopRow project={project} index={index} />
              <div className={isDefault ? styles.previewDefault : styles.previewPopover}>
                <PreviewThumb project={project} />
                <p className={styles.summary}>{project.summary}</p>
                <ProjectActions project={project} />
              </div>

              {/* Mobile: accordion, one open at a time. */}
              <button
                type="button"
                className={styles.trigger}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                <span className={styles.triggerName}>{project.name}</span>
                <span className={styles.symbol} aria-hidden="true">
                  {open ? ui.collapseSymbol : ui.expandSymbol}
                </span>
              </button>
              <div id={panelId} className={styles.panel} hidden={!open}>
                <p className={styles.panelTag}>{project.tag}</p>
                <p className={styles.panelSummary}>{project.summary}</p>
                <ProjectActions project={project} />
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
