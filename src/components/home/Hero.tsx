import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { heroPhoto } from "@/data/photography";
import styles from "./home.module.css";

export function Hero() {
  return <section id="home" className={styles.hero} aria-labelledby="hero-title">
    <div className={styles.heroPhoto}><Photo photo={heroPhoto} priority /></div>
    <div className={styles.heroShade}/>
    <div className={styles.heroContent}>
      <p className="eyebrow"><span className="accent-dot"/> Independent photography · Wicklow, Ireland</p>
      <h1 id="hero-title">Capturing moments.<br/><em>Preserving stories.</em></h1>
      <p className={styles.heroCopy}>Timeless photography inspired by genuine emotion, connection and individuality.</p>
      <div className="button-row">
        <a className="button button-primary" href="#contact">Book a session <ArrowUpRight size={18}/></a>
        <a className="button button-glass" href="#portfolio">Explore my work <ArrowDownRight size={18}/></a>
      </div>
    </div>
    <div className={styles.heroCaption}><span>01 / The animal collection</span><span>Currently booking interest</span></div>
  </section>;
}
