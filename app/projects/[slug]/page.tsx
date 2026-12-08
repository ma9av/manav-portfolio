import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { site } from "@/config/site.config";
import { BrandStar } from "@/components/BrandStar/BrandStar";
import { Button } from "@/components/Button/Button";
import { Cursor } from "@/components/Cursor/Cursor";
import { ProgressSquiggle } from "@/components/ProgressSquiggle/ProgressSquiggle";
import { ProjectEnter } from "@/components/ProjectPage/ProjectEnter";
import { ProjectGallery } from "@/components/ProjectPage/ProjectGallery";
import { ArrowUpRightIcon } from "@/components/Icons/Icons";
import styles from "@/components/CaseStudy/caseStudy.module.css";

const ui = site.projectPage;

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return site.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const project = site.projects.find((entry) => entry.slug === slug);
  if (!project) return {};
  return { title: `${project.name} | ${site.person.name}`, description: project.summary };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const index = site.projects.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const project = site.projects[index];
  const next = site.projects[(index + 1) % site.projects.length];
  const { details } = project;

  return (
    <>
      <div className={styles.page}>
        <header className={styles.header}>
          <BrandStar href="/" />
          <Link className={styles.back} href={ui.backHref}>
            <span aria-hidden="true">{ui.backGlyph}</span> {ui.back}
          </Link>
        </header>

        <ProjectEnter>
          <main className={styles.main}>
            <article>
              <div className={styles.intro}>
                <p className={styles.eyebrow} data-enter>
                  {String(index + 1).padStart(2, "0")}{ui.eyebrowSeparator}{ui.caseLabel}
                </p>
                <h1 className={styles.title} data-enter>
                  {project.name}
                </h1>
                <p className={styles.tag} data-enter>
                  {project.tag}
                </p>
              </div>

              <ProjectGallery photos={details.gallery} />

              <dl className={styles.meta} data-enter>
                <div>
                  <dt>{ui.yearLabel}</dt>
                  <dd>{details.year}</dd>
                </div>
                <div>
                  <dt>{ui.roleLabel}</dt>
                  <dd>{details.role}</dd>
                </div>
                <div>
                  <dt>{ui.stackLabel}</dt>
                  <dd>{details.stack.join(", ")}</dd>
                </div>
              </dl>

              <section className={styles.block} aria-labelledby="overview-title" data-enter>
                <h2 id="overview-title" className={styles.blockTitle}>
                  {ui.overviewTitle}
                </h2>
                <div className={styles.copy}>
                  {details.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section className={styles.block} aria-labelledby="highlights-title" data-enter>
                <h2 id="highlights-title" className={styles.blockTitle}>
                  {ui.highlightsTitle}
                </h2>
                <ol className={styles.highlights}>
                  {details.highlights.map((highlight, i) => (
                    <li key={highlight} className={styles.highlight}>
                      <span className={styles.highlightNumber}>{String(i + 1).padStart(2, "0")}</span>
                      <span className={styles.highlightText}>{highlight}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {project.visitUrl ? (
                <div className={styles.actions} data-enter>
                  <Button href={project.visitUrl} variant="green" newTab className={styles.buttonIcon}>
                    {ui.visitLabel}
                    <ArrowUpRightIcon size={18} />
                  </Button>
                </div>
              ) : null}
            </article>

            <nav className={styles.next} aria-label={ui.nextLabel} data-enter>
              <Link className={styles.nextLink} href={`${ui.basePath}/${next.slug}`}>
                <span className={styles.nextLabel}>{ui.nextLabel}</span>
                <span className={styles.nextName}>{next.name}</span>
                <span className={styles.nextArrow} aria-hidden="true">
                  {ui.nextGlyph}
                </span>
              </Link>
            </nav>
          </main>
        </ProjectEnter>

        <footer className={styles.footer}>{site.footer.text}</footer>
      </div>
      <ProgressSquiggle />
      <Cursor />
    </>
  );
}
