import { site } from "@/config/site.config";
import { Button } from "@/components/Button/Button";
import styles from "./Contact.module.css";

export function Contact() {
  const item = site.nav.find((entry) => entry.id === "contact")!;
  return (
    <section
      id={item.id}
      aria-labelledby="contact-title"
      className={styles.contact}
      data-reveal
      data-reveal-side="left"
    >
      <div data-reveal-title>
        <span className={styles.number}>{item.number}</span>
        <h2 id="contact-title" className={styles.title}>
          {site.contact.titleLines.map((line, index) => (
            <span key={line} className={styles.line}>
              {index > 0 && " "}
              {line}
            </span>
          ))}
        </h2>
      </div>

      <div data-reveal-body>
        <div className={styles.actions}>
          <Button href={`mailto:${site.contact.email}`} variant="orange">
            {site.contact.email}
          </Button>
          <Button href={site.person.resume} variant="ink" download>
            {site.labels.downloadResume}
          </Button>
          <Button href={`tel:${site.labels.phoneNumber}`} variant="green">
            {site.labels.phoneNumber}
          </Button>
          <ul className={styles.links}>
            {site.contact.links.map((link) => (
              <li key={link.label}>
                <a className={styles.link} href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <footer className={styles.footer}>
          <span>{site.footer.text}</span>
          <a className={styles.link} href="#top">
            {site.labels.backToTop}
          </a>
        </footer>
      </div>
    </section>
  );
}
