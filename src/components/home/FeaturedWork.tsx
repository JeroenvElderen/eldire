"use client";
import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Photo } from "@/components/ui/Photo";
import { portfolio } from "@/data/photography";
import styles from "./home.module.css";

export function FeaturedWork() {
  const gallery = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const element = gallery.current;
    if (!element) return;
    element.scrollBy({ left: direction * element.clientWidth * 0.75, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return <section id="portfolio" className="content-section">
    <SectionHeading eyebrow="02 / Portfolio" title="Through the lens.">
      <div className="button-row"><button type="button" className="icon-button" aria-label="Previous photographs" onClick={() => move(-1)}><ArrowLeft size={20}/></button><button type="button" className="icon-button" aria-label="Next photographs" onClick={() => move(1)}><ArrowRight size={20}/></button></div>
    </SectionHeading>
    <div ref={gallery} className={styles.gallery} tabIndex={0} aria-label="Animal photography preview gallery">
      {portfolio.map((photo, index) => <figure key={photo.src} className={styles.galleryItem}><Photo photo={photo}/><figcaption><span>Animal collection</span><span>{String(index+1).padStart(2,"0")}</span></figcaption></figure>)}
    </div>
    <p className="preview-note">Design preview · Sample imagery, not photographs taken by Eldire.</p>
  </section>;
}
