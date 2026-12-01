import { ServiceCard } from "./ServiceCard";
import { services } from "@/data/photography";
import styles from "./home.module.css";
import collectionStyles from "./ServiceCard.module.css";

export function Photography() {
  return <section id="photography" className={`${styles.collections} ${collectionStyles.collectionLayout}`} aria-label="Photography collections">
    <div className={collectionStyles.grid}>{services.map(service => <ServiceCard key={service.id} service={service}/>)}</div>
  </section>;
}
