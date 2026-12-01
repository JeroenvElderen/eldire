"use client";
import { useState } from "react";
import { site } from "@/config/site";
import styles from "./layout.module.css";

export function Brand({ compact }: { compact: boolean }) {
  const [failed, setFailed] = useState<string[]>([]);
  const logo = compact ? site.compactLogo : site.logo;
  return <a className={styles.brand} href="#home" aria-label="Eldire Photography home">
    {logo && !failed.includes(logo) ? <img key={logo} className={styles.approvedLogo} src={logo} alt="Eldire Photography" onError={() => setFailed(previous => [...previous, logo])}/> : compact ? <span className={styles.monogram} aria-hidden="true">E</span> : <span className={styles.wordmark}><i>E</i>ELDIRE<small>PHOTOGRAPHY</small></span>}
  </a>;
}
