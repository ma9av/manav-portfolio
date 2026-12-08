import { existsSync } from "node:fs";
import path from "node:path";
import type { CSSProperties } from "react";
import { site } from "@/config/site.config";
import { HeroArt } from "./HeroArt";
import { HeroMotion } from "./HeroMotion";
import styles from "./Hero.module.css";

// The photo is optional. Without the file in /public a gray stand-in is drawn instead.
function resolvePhoto(): string | null {
  const relative = site.person.photo.replace(/^\//, "");
  const candidates = [relative];
  // Accept .png beside a .webp path so either optimized format works.
  if (relative.endsWith(".webp")) candidates.push(relative.replace(/\.webp$/, ".png"));
  if (relative.endsWith(".png")) candidates.push(relative.replace(/\.png$/, ".webp"));
  for (const file of candidates) {
    if (existsSync(path.join(process.cwd(), "public", file))) {
      return `/${file}`;
    }
  }
  return null;
}

const artW = site.hero.artWidthDesktop;
const heroVars = {
  "--art-bottom-desktop": `${site.hero.artBottomOffsetDesktop}px`,
  "--art-bottom-mobile": `${site.hero.artBottomOffsetMobile}px`,
  "--art-width-desktop": `clamp(${artW.min}px, ${artW.vw}vw, ${artW.max}px)`,
  "--photo-width": `${site.hero.photoWidthPercent}%`,
  "--photo-height": `${site.hero.photoHeightPercent}%`,
  "--art-desktop-top": site.hero.artVerticalCenterDesktop
    ? `calc(50% + ${site.hero.artCenterOffsetPercent}%)`
    : "auto",
  "--art-desktop-bottom": site.hero.artVerticalCenterDesktop
    ? "auto"
    : `var(--art-bottom-desktop)`,
  "--art-desktop-translate": site.hero.artVerticalCenterDesktop ? "translateY(-50%)" : "none",
} as CSSProperties;

export function Hero() {
  return (
    <HeroMotion className={styles.hero} labelledBy="hero-title" style={heroVars}>
      <h1 id="hero-title" className={styles.name} data-hero-text>
        {/* One word per line, so a long name stacks instead of running under the art. */}
        {site.person.heroName.split(" ").map((word, index) => (
          <span key={index} className={styles.word}>
            {index > 0 && " "}
            {word}
          </span>
        ))}
      </h1>
      <p className={styles.tagline} data-hero-text>
        {site.person.tagline}
      </p>

      <div className={styles.art}>
        <HeroArt photoSrc={resolvePhoto()} />
      </div>

      {site.hero.showScrollLabel && (
        <span className={styles.scroll} aria-hidden="true">
          {site.labels.scroll}
        </span>
      )}
    </HeroMotion>
  );
}
