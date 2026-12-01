"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Copy, MapPin } from "lucide-react";
import { site } from "@/config/site";
import styles from "./Contact.module.css";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [draft, setDraft] = useState("");
  const email = site.email as string | null;
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = ["Hello Eldire Photography,", "", "I'd like to enquire about an animal photography session.", "", "Animal: "+data.get("animal"), "Preferred setting: "+data.get("setting"), "Details: "+(data.get("details") || "To be discussed"), "", "Thank you!"].join("\n");
    setCopied(false);
    setDraft(message);
  }
  async function copyDraft() {
    try { await navigator.clipboard.writeText(draft); setCopied(true); } catch { setCopied(false); }
  }
  return <section id="contact" className={styles.section} aria-labelledby="contact-title">
    <div className={styles.panel}>
      <div className={styles.intro}>
        <p className="eyebrow">Your story starts here</p>
        <h2 id="contact-title">Let's create something <em>timeless.</em></h2>
        <p>Tell me a little about the animal you'd love to photograph and the experience you have in mind.</p>
        <span className={styles.location}><MapPin size={18}/> {site.location}</span>
        {!email && <p className={styles.notice}>Online enquiries are not open yet. You can prepare a session enquiry below and keep a copy for later. Nothing is sent or saved by the website.</p>}
      </div>
      <form className={styles.form} onSubmit={prepare}>
        <label>Who are we photographing?<select name="animal" required defaultValue="Dog"><option>Dog</option><option>Multiple dogs</option><option>Other animal</option></select></label>
        <label>Preferred setting<select name="setting" defaultValue="Outdoor / natural surroundings"><option>Outdoor / natural surroundings</option><option>At home</option><option>Open to suggestions</option></select></label>
        <label>Anything else? <small>Optional</small><textarea name="details" rows={3} maxLength={1000} placeholder="Personality, location ideas or the kind of photographs you would love…"/></label>
        <button type="submit" className="button button-primary">Prepare enquiry <ArrowUpRight size={17}/></button>
        {draft && <div className={styles.result}><label>Enquiry draft<textarea readOnly rows={7} value={draft}/></label><div className={styles.actions}><button type="button" className="button button-glass" onClick={copyDraft}><Copy size={16}/> {copied?"Copied":"Copy enquiry"}</button>{email && <a className="button button-primary" href={"mailto:"+email+"?subject="+encodeURIComponent("Animal photography enquiry")+"&body="+encodeURIComponent(draft)}>Open email</a>}</div><p role="status">{copied?"Draft copied. Nothing has been sent.":"Review your draft. It has not been sent."}</p></div>}
      </form>
    </div>
    <footer className={styles.footer}><img src={site.logo ?? "/images/eldire-logo-champagne.svg"} alt={site.name}/><span>© {new Date().getFullYear()} {site.name} · {site.location}</span><a href="#home">Back to top ↑</a></footer>
  </section>;
}
