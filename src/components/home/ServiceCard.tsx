import { ArrowRight, PawPrint, UserRound, Heart, CalendarDays } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { Service } from "@/data/photography";
import styles from "./home.module.css";
const icons = { animals: PawPrint, portraits: UserRound, weddings: Heart, events: CalendarDays };
export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.id as keyof typeof icons] ?? PawPrint;
  const content = <>
    <Photo photo={service.photo} className={styles.servicePhoto} />
    <div className={styles.serviceShade}/>
    {service.status === "soon" && <span className={styles.status}>Coming soon</span>}
    <div className={styles.serviceContent}>
      <Icon className={styles.serviceIcon} size={29} strokeWidth={1.35}/>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      {service.status === "available" && <span className={styles.cardArrow}><ArrowRight size={21}/></span>}
    </div>
  </>;
  return service.status === "available" ? <a className={styles.serviceCard} href="#contact" aria-label="Enquire about dog and animal photography">{content}</a> : <article className={styles.serviceCard} data-soon="true">{content}</article>;
}
