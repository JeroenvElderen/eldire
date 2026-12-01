import { ArrowRight, CalendarDays, Camera } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { heroPhoto } from "@/data/photography";
import styles from "./home.module.css";

export function Hero() {
  return <section id="home" className={styles.hero} aria-labelledby="hero-title">
    <div className={styles.heroPhoto}><Photo photo={heroPhoto} priority /></div>
    <div className={styles.heroShade}/>
    <div className={styles.heroContent}>
      <p className={styles.heroEyebrow}><span/>Professional photography<span/></p>
      <h1 id="hero-title">Capturing<br/>moments.<em>Preserving Stories.</em></h1>
      <p className={styles.heroCopy}>Timeless photography inspired by genuine emotion, connection and individuality.</p>
      <div className="button-row">
        <a className="button button-primary" href="#contact"><CalendarDays size={18}/> Book a Session <ArrowRight size={17}/></a>
        <a className="button button-glass" href="#photography"><Camera size={17}/> Explore Photography</a>
      </div>
    </div>
  </section>;
}
