import { site } from "@/config/site.config";
import { Section } from "@/components/Section/Section";
import styles from "./Stack.module.css";

export function Stack() {
  const item = site.nav.find((entry) => entry.id === "stack")!;
  return (
    <Section id={item.id} number={item.number} title={item.label} flipped>
      <div className={styles.groups}>
        {site.stack.map((group) => (
          <div key={group.group} className={styles.group}>
            <h3 className={styles.heading}>{group.group}</h3>
            <ul className={styles.list}>
              {group.items.map((entry) => (
                <li key={entry} className={styles.chip} data-cursor="hover">
                  {entry}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
