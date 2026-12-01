import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "./ServiceCard";
import { services } from "@/data/photography";
import styles from "./home.module.css";

export function Photography() {
  return <section id="photography" className="content-section">
    <SectionHeading eyebrow="01 / Photography" title="The collections."><p>Launching with dogs and animals.<br/>More stories to follow.</p></SectionHeading>
    <div className={styles.serviceGrid}>{services.map(service => <ServiceCard key={service.id} service={service}/>)}</div>
  </section>;
}
