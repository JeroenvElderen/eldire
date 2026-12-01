import { ArrowUpRight } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { Service } from "@/data/photography";
import styles from "./home.module.css";

export function ServiceCard({ service }: { service: Service }) {
  const content = <>
    <Photo photo={service.photo} className={styles.servicePhoto} />
    <div className={styles.serviceShade}/>
    {service.status === "soon" && <span className={styles.status}>Coming soon</span>}
    <div className={styles.serviceContent}>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      {service.status === "available" && <span className={styles.cardArrow}><ArrowUpRight size={20}/></span>}
    </div>
  </>;
  return service.status === "available"
    ? <a className={styles.serviceCard} href="#contact" aria-label="Enquire about dog and animal photography">{content}</a>
    : <article className={styles.serviceCard} data-soon="true">{content}</article>;
}
