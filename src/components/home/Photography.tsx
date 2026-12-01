import { ServiceCard } from "./ServiceCard";
import { services } from "@/data/photography";
import styles from "./home.module.css";
export function Photography() {
  return <section id="photography" className={styles.collections} aria-label="Photography collections">
    <div className={styles.serviceGrid}>{services.map(service => <ServiceCard key={service.id} service={service}/>)}</div>
  </section>;
}
