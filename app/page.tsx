import { Nav } from "@/components/Nav/Nav";
import { Hero } from "@/components/Hero/Hero";
import { Ticker } from "@/components/Ticker/Ticker";
import { About } from "@/components/About/About";
import { Experience } from "@/components/Experience/Experience";
import { Projects } from "@/components/Projects/Projects";
import { Stack } from "@/components/Stack/Stack";
import { Contact } from "@/components/Contact/Contact";
import { ScrollMotion } from "@/components/Motion/ScrollMotion";
import { ProgressSquiggle } from "@/components/ProgressSquiggle/ProgressSquiggle";
import { Cursor } from "@/components/Cursor/Cursor";
import styles from "./page.module.css";

export default function Home() {
  return (
    <>
      <div id="top" className={styles.page}>
        <Nav />
        <ScrollMotion>
          <Hero />
          <Ticker />
          <About />
          <Experience />
          <Projects />
          <Stack />
          <Contact />
        </ScrollMotion>
      </div>
      <ProgressSquiggle />
      <Cursor />
    </>
  );
}
