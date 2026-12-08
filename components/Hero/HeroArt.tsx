import Image from "next/image";
import type { CSSProperties } from "react";
import { site } from "@/config/site.config";
import styles from "./HeroArt.module.css";

const BLOB_PATH = "M170 140 q40 -30 76 -4 q30 30 4 66 q-36 34 -74 8 q-24 -30 -6 -70Z";
const TRIANGLE_POINTS = "40,252 84,178 128,252";
const DOT_XS = [238, 252, 266];
const DOT_YS = [54, 68, 82];

type Props = {
  /** Path in /public when the photo file exists, otherwise null and a gray stand-in is drawn. */
  photoSrc: string | null;
};

/*
 * One box that holds the SVG backdrop and the photo. Position the box, never the pieces.
 * Each piece is a hard ink shadow (same shape, offset 6,6) plus the top shape.
 * Geometry comes from assets/hero-backdrop.svg.
 * data-drift wraps each piece so scroll drift and pointer parallax never fight over one transform.
 */
export function HeroArt({ photoSrc }: Props) {
  const photoVars = {
    "--photo-width": `${site.hero.photoWidthPercent}%`,
    "--photo-height": `${site.hero.photoHeightPercent}%`,
  } as CSSProperties;

  return (
    <div className={styles.art} data-art style={photoVars}>
      <svg className={styles.svg} viewBox="0 0 320 280" aria-hidden="true" focusable="false">
        <g data-drift="circle">
          <g data-piece="circle">
            <g data-shadow="circle" className={styles.shadow} transform="translate(6 6)">
              <circle cx="120" cy="118" r="84" />
            </g>
            <circle className={`${styles.top} ${styles.circle}`} cx="120" cy="118" r="84" />
          </g>
        </g>

        <g data-drift="blob">
          <g data-piece="blob">
            <g data-shadow="blob" className={styles.shadow} transform="translate(6 6)">
              <path d={BLOB_PATH} />
            </g>
            <path className={`${styles.top} ${styles.blob}`} d={BLOB_PATH} />
          </g>
        </g>

        <g data-drift="triangle">
          <g data-piece="triangle">
            <g data-shadow="triangle" className={styles.shadow} transform="translate(6 6)">
              <polygon points={TRIANGLE_POINTS} />
            </g>
            <polygon className={`${styles.top} ${styles.triangle}`} points={TRIANGLE_POINTS} />
          </g>
        </g>

        <g data-drift="disc">
          <g data-piece="disc">
            <g data-shadow="disc" className={styles.shadow} transform="translate(6 6)">
              <circle cx="252" cy="68" r="34" />
            </g>
            <circle className={styles.disc} cx="252" cy="68" r="34" />
            <g className={styles.dots}>
              {DOT_YS.flatMap((y) => DOT_XS.map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" />))}
            </g>
          </g>
        </g>

        {photoSrc === null && (
          <g className={styles.placeholder} data-photo>
            <circle cx="165" cy="118" r="38" />
            <path d="M95 280 Q95 190 165 172 Q235 190 235 280 Z" />
          </g>
        )}
      </svg>

      {photoSrc !== null && (
        <div className={styles.photoFrame} data-photo>
          <Image
            className={styles.photo}
            src={photoSrc}
            alt={site.person.photoAlt}
            fill
            priority
            quality={85}
            sizes="(min-width: 1100px) 36vw, (min-width: 900px) 520px, 100vw"
          />
        </div>
      )}
    </div>
  );
}
