import { SectionHeading } from "@/components/ui/SectionHeading";
import styles from "./home.module.css";
export function About() {
  return <section id="about" className={"content-section " + styles.about}>
    <SectionHeading eyebrow="03 / Behind the lens" title="Beauty in the genuine."/>
    <div className={styles.aboutCopy}><p>Based in Wicklow, Ireland, Eldire Photography is built around a love of genuine connections and the quiet details that make a moment meaningful.</p><p>Our first collection celebrates the character, spirit and individuality of animals. Portraits, weddings and events will follow as the studio grows.</p></div>
  </section>;
}
