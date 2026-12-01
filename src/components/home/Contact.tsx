import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import styles from "./home.module.css";

export function Contact() {
  return <section id="contact" className={styles.contact}>
    <div><p className="eyebrow">04 / Your story starts here</p><h2>Let's create something <em>timeless.</em></h2><p>Dog and animal photography in {site.location}.</p></div>
    {site.email ? <a className="button button-primary" href={"mailto:" + site.email}>Get in touch <ArrowUpRight size={18}/></a> : <p className={styles.bookingNotice}>Online enquiries opening soon.</p>}
    <footer className={styles.footer}><span>© {new Date().getFullYear()} {site.name}</span><span>{site.location}</span></footer>
  </section>;
}
