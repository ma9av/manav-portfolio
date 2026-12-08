import { site } from "@/config/site.config";
import { Section } from "@/components/Section/Section";
import styles from "./About.module.css";

export function About() {
  const item = site.nav.find((entry) => entry.id === "about")!;
  return (
    <Section id={item.id} number={item.number} title={item.label}>
      <p className={styles.bio}>{site.about.bio}</p>
      <ul className={styles.skills}>
        {site.about.skills.map((skill) => (
          <li key={skill} className={styles.skill}>
            {skill}
          </li>
        ))}
      </ul>
    </Section>
  );
}
