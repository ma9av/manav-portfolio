"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { site, type ProjectPhoto } from "@/config/site.config";
import styles from "./ProjectGallery.module.css";

const ui = site.projectPage;

type Props = {
  photos: ProjectPhoto[];
};

function Photo({ photo }: { photo: ProjectPhoto }) {
  const [failed, setFailed] = useState(!photo.src);

  return (
    <figure className={styles.card}>
      {photo.src && !failed ? (
        <Image
          className={styles.image}
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 900px) 52vw, 78vw"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className={styles.placeholder} aria-hidden="true" />
      )}
      <figcaption className={styles.caption}>{photo.label}</figcaption>
    </figure>
  );
}

// Full-bleed horizontal strip of project photos. Scrolls sideways on trackpad, wheel and touch.
export function ProjectGallery({ photos }: Props) {
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scroller.current;
    if (!node) return;

    // Turn vertical wheel into sideways scroll while the pointer is over the strip.
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      if (node.scrollWidth <= node.clientWidth) return;
      event.preventDefault();
      node.scrollLeft += event.deltaY;
    };

    node.addEventListener("wheel", onWheel, { passive: false });
    return () => node.removeEventListener("wheel", onWheel);
  }, []);

  if (photos.length === 0) return null;

  return (
    <section className={styles.gallery} aria-labelledby="gallery-title" data-enter>
      <div className={styles.head}>
        <h2 id="gallery-title" className={styles.title}>
          {ui.galleryTitle}
        </h2>
        <p className={styles.hint}>{ui.galleryHint}</p>
      </div>
      <div
        ref={scroller}
        className={styles.scroller}
        tabIndex={0}
        data-cursor="text"
        aria-label={`${ui.galleryTitle}. ${ui.galleryHint}`}
      >
        <ul className={styles.track}>
          {photos.map((photo) => (
            <li key={photo.label} className={styles.item}>
              <Photo photo={photo} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
