import { ArrowRight, PawPrint, UserRound, Heart, CalendarDays } from "lucide-react";
import { Photo } from "@/components/ui/Photo";
import type { Service } from "@/data/photography";
import styles from "./ServiceCard.module.css";

const icons = { animals: PawPrint, portraits: UserRound, weddings: Heart, events: CalendarDays };

export function ServiceCard({ service }: { service: Service }) {
  const Icon = icons[service.id as keyof typeof icons] ?? PawPrint;
  const available = service.status === "available";
  const content = <>
    <Photo photo={service.photo} className={styles.photo} />
    <div className={styles.shade} aria-hidden="true" />
    <span className={styles.status}>{available ? "Available collection" : "Coming soon"}</span>
    <div className={styles.content}>
      <Icon className={styles.icon} size={29} strokeWidth={1.4} aria-hidden="true" />
      <h3 className={styles.title}>{service.title}</h3>
      <p className={styles.description}>{service.description}</p>
      <span className={styles.action}>
        {available ? <>Discover sessions <ArrowRight size={17} aria-hidden="true" /></> : <span className={styles.future}>Future collection</span>}
      </span>
    </div>
  </>;
  return available
    ? <a className={styles.card} data-service={service.id} data-available="true" href="#experience" aria-label="Discover dog and animal photography sessions">{content}</a>
    : <article className={styles.card} data-service={service.id} data-available="false">{content}</article>;
}
