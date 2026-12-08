import { site } from "@/config/site.config";
import { BrandStar } from "@/components/BrandStar/BrandStar";
import { Button } from "@/components/Button/Button";
import { MobileMenu } from "@/components/MobileMenu/MobileMenu";
import styles from "./Nav.module.css";

export function Nav() {
  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label={site.labels.primaryNav}>
        <BrandStar />

        <ul className={styles.links}>
          {site.nav.map((item) => (
            <li key={item.id}>
              <a className={styles.link} href={`#${item.id}`}>
                {item.number} {item.label}
              </a>
            </li>
          ))}
          <li>
            <Button href={site.person.resume} variant="outline" size="compact" download>
              {site.labels.resume}
            </Button>
          </li>
        </ul>

        <MobileMenu />
      </nav>
    </header>
  );
}
