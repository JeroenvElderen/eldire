import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { portfolio } from "@/data/photography";
import styles from "./Editorial.module.css";

export function FeaturedWork() {
  const examples = [portfolio[0], portfolio[3]];
  return <section id="portfolio" className={styles.section} aria-labelledby="gallery-title">
    <div className={styles.heading}>
      <div><p className={styles.kicker}>The animal collection</p><h2 id="gallery-title">Character in <em>every frame.</em></h2></div>
      <p>From quiet portraits to moments of pure energy, a glimpse of the photographic direction behind Eldire.</p>
    </div>
    <div className={styles.gallery}>
      {examples.map((photo,index) => <figure key={photo.src} className={styles.galleryFigure} data-primary={index===0}>
        <Photo photo={photo} className={styles.galleryPhoto}/>
        <figcaption className={styles.galleryCaption}><span>{index===0?"Spirit & movement":"Quiet connection"}</span><small>Illustrative preview</small></figcaption>
      </figure>)}
    </div>
    <div className={styles.galleryFoot}><p>Concept imagery for the upcoming collection. Original client photography will replace these previews.</p><a href="#experience">Discover the experience <ArrowUpRight size={17}/></a></div>
  </section>;
}
