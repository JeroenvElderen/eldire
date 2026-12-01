import { ArrowRight, MapPin, PawPrint } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { portfolio } from "@/data/photography";
import { DecorativeWave } from "./DecorativeWave";
import styles from "./About.module.css";

export function About() {
  return <section id="about" className={styles.section} aria-labelledby="about-title">
    <DecorativeWave />
    <div className={styles.editorial}>
      <figure className={styles.visual}>
        <div className={styles.imageFrame}>
          <Photo photo={portfolio[0]} className={styles.image}/>
          <div className={styles.imageShade} aria-hidden="true"/>
          <div className={styles.imageLabel} aria-hidden="true"><PawPrint size={17} strokeWidth={1.4}/> Character in every frame</div>
        </div>
        <figcaption className={styles.caption}>Illustrative collection preview</figcaption>
      </figure>
      <div className={styles.story}>
        <p className={styles.kicker}><span/> Behind the lens</p>
        <h2 id="about-title">Every moment<br className={styles.desktopBreak}/> has a story.<em>Every story deserves to be remembered.</em></h2>
        <div className={styles.copy}>
          <p>Working with dogs every day has taught me to appreciate their individual personalities, the quiet moments and the genuine connections they share with us.</p>
          <p>That's the inspiration behind Eldire Photography. Based in Wicklow, I want to capture animals as they truly are, creating photographs that feel natural, personal and meaningful.</p>
        </div>
        <div className={styles.details}>
          <span className={styles.location}><MapPin size={17} strokeWidth={1.5}/> Wicklow, Ireland</span>
          <a className={styles.link} href="#photography">Explore my photography <ArrowRight size={17}/></a>
        </div>
      </div>
    </div>
  </section>;
}
