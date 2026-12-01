import styles from "./DecorativeWave.module.css";

export function DecorativeWave() {
  return <div className={styles.wave} aria-hidden="true">
    <svg viewBox="0 0 1440 240" preserveAspectRatio="none" focusable="false">
      <defs>
        <linearGradient id="eldireRibbon" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0" stopColor="#967ab9" stopOpacity="0"/>
          <stop offset=".18" stopColor="#e6c092" stopOpacity=".62"/>
          <stop offset=".39" stopColor="#f4d4a7" stopOpacity=".92"/>
          <stop offset=".65" stopColor="#967ab9" stopOpacity=".85"/>
          <stop offset=".85" stopColor="#e6c092" stopOpacity=".9"/>
          <stop offset="1" stopColor="#e6c092" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="eldireRibbonFill" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop stopColor="#193b79" stopOpacity="0"/>
          <stop offset=".28" stopColor="#193b79" stopOpacity=".13"/>
          <stop offset=".6" stopColor="#967ab9" stopOpacity=".27"/>
          <stop offset=".86" stopColor="#67488c" stopOpacity=".17"/>
          <stop offset="1" stopColor="#67488c" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="eldireRibbonFade" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0" stopColor="white"/>
          <stop offset=".32" stopColor="white"/>
          <stop offset=".75" stopColor="white" stopOpacity=".12"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <mask id="eldireRibbonMask" maskUnits="userSpaceOnUse" x="0" y="0" width="1440" height="240">
          <rect x="0" y="0" width="1440" height="240" fill="url(#eldireRibbonFade)"/>
        </mask>
      </defs>
      <path d="M0 78 C240 145 380 0 650 67 S1000 136 1200 42 S1380 40 1440 53 L1440 240 H0 Z" fill="url(#eldireRibbonFill)" mask="url(#eldireRibbonMask)"/>
      <path className={styles.primary} d="M0 78 C240 145 380 0 650 67 S1000 136 1200 42 S1380 40 1440 53" fill="none" stroke="url(#eldireRibbon)" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/>
      <path className={styles.secondary} d="M0 106 C250 38 440 48 650 95 S1020 152 1250 75 S1380 63 1440 77" fill="none" stroke="url(#eldireRibbon)" strokeWidth=".8" opacity=".42" vectorEffect="non-scaling-stroke"/>
    </svg>
  </div>;
}
