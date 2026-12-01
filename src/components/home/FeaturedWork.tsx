"use client";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import { portfolio } from "@/data/photography";
import styles from "./home.module.css";

export function FeaturedWork() {
  const [active, setActive] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  function go(index: number) { setActive((index + portfolio.length) % portfolio.length); }
  const visible = Array.from({length:3}, (_,i) => portfolio[(active+i)%portfolio.length]);
  return <section id="portfolio" className={styles.featured}>
    <h2 className={styles.featuredTitle}><span/>Featured work<span/></h2>
    <div className={styles.galleryFrame}>
      <button type="button" className={styles.galleryArrow} aria-label="Previous photograph" onClick={() => go(active-1)}><ChevronLeft size={20}/></button>
      <div className={styles.gallery} onTouchStart={e => { touchStart.current={ x: e.touches[0].clientX, y: e.touches[0].clientY }; }} onTouchEnd={e => { if(touchStart.current===null)return; const dx=e.changedTouches[0].clientX-touchStart.current.x; const dy=e.changedTouches[0].clientY-touchStart.current.y; if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.3)go(active+(dx<0?1:-1)); touchStart.current=null; }} onTouchCancel={() => { touchStart.current=null; }} aria-label="Illustrative photography gallery" aria-live="polite">
        {visible.map((photo) => <figure key={photo.src} className={styles.galleryItem}><Photo photo={photo}/></figure>)}
      </div>
      <button type="button" className={styles.galleryArrow} aria-label="Next photograph" onClick={() => go(active+1)}><ChevronRight size={20}/></button>
    </div>
    <div className={styles.dots}>{portfolio.map((photo,index) => <button key={photo.src} type="button" aria-label={"Show photograph "+(index+1)} aria-pressed={active===index} onClick={() => go(index)}/>)}</div>
    <p className="preview-note">Design preview · Illustrative images, not Eldire's own portfolio.</p>
  </section>;
}
