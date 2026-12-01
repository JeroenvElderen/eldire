import { site } from "@/config/site";
import styles from "./layout.module.css";

export function Brand({ compact }: { compact: boolean }) {
  const logo = compact ? site.compactLogo : site.logo;
  return <a className={styles.brand} href="#home" aria-label="Eldire Photography home">
    {logo ? <img src={logo} alt="Eldire Photography" /> : compact ? <span className={styles.monogram} aria-hidden="true">E</span> : <span className={styles.wordmark}>ELDIRE<small>PHOTOGRAPHY</small></span>}
  </a>;
}
