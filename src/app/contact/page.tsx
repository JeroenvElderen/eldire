import type { Metadata } from "next";
import { MapPin, Mail, Instagram, Facebook, Youtube, ArrowRight, Zap, Mountain, Heart } from "lucide-react";
import ContactForm from "./ContactForm";
import "./contact.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Iradora Photography in Bray, County Wicklow, Ireland.",
};

const benefits = [
  { Icon: Zap, title: "Quick Response", description: "I aim to respond as promptly as possible once enquiries open." },
  { Icon: Mountain, title: "Flexible Locations", description: "Sessions in nature, at home or at a place meaningful to you." },
  { Icon: Heart, title: "Personalised Sessions", description: "Tailored to your story, style and what matters most to you." },
];

export default function Contact() {
  return <article className="ir-contact-page">
    <section className="ct-hero" aria-labelledby="ct-title">
      <div className="ct-hero-art" aria-hidden="true"/>
      <div className="ct-hero-copy">
        <p className="ct-kicker">Get in Touch</p>
        <h1 id="ct-title">Let's Create<br/>Something <em>Special</em></h1>
        <p>Have a question, an idea, or ready to book a session?<br className="ct-desktop-break"/> I'd love to hear from you. Get in touch and let's bring your vision to life.</p>
      </div>
    </section>
    <div className="ct-content">
      <div className="ct-panels">
        <section className="ct-panel ct-message" aria-labelledby="ct-message-title">
          <h2 className="ct-heading" id="ct-message-title">Send a Message</h2>
          <ContactForm/>
        </section>
        <section className="ct-panel ct-details" aria-labelledby="ct-details-title">
          <h2 className="ct-heading" id="ct-details-title">Contact Details</h2>
          <div className="ct-methods">
            <div className="ct-method">
              <span className="ct-method-icon"><MapPin aria-hidden="true"/></span>
              <div><h3>Based in Bray, Co. Wicklow</h3><p>Serving Wicklow, Dublin and beyond</p></div>
            </div>
            <div className="ct-method">
              <span className="ct-method-icon"><Mail aria-hidden="true"/></span>
              <div><h3>Email</h3><p>Contact address coming soon</p></div>
            </div>
            <div className="ct-method ct-whatsapp-method">
              <span className="ct-method-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20.5 11.7a8.6 8.6 0 0 1-12.8 7.5L3 20.5l1.3-4.6a8.6 8.6 0 1 1 16.2-4.2Z"/><path d="M8.2 7.5c-.6 0-1 .6-1 1.4 0 2.8 3.2 6 6 6.7.9.2 2-.3 2.3-1 .2-.5.2-.8-.3-1l-2-1c-.4-.2-.6-.1-.9.2l-.6.7c-1.6-.7-2.8-1.8-3.4-3.3l.7-.7c.2-.3.2-.5.1-.8l-.6-1.8c-.2-.4-.5-.4-.9-.4Z"/></svg></span>
              <div><h3>WhatsApp</h3><p>Quick and easy chat · coming soon</p>
                <button className="ir-btn outline ct-whatsapp" disabled type="button" title="WhatsApp number not yet configured">Message on WhatsApp <ArrowRight size={16}/></button>
              </div>
            </div>
          </div>
          <div className="ct-social">
            <h2 className="ct-heading">Follow My Work</h2>
            <div className="ct-social-links" aria-label="Social profiles coming soon">
              <button type="button" disabled aria-label="Instagram — coming soon"><Instagram/></button>
              <button type="button" disabled aria-label="Facebook — coming soon"><Facebook/></button>
              <button type="button" disabled aria-label="YouTube — coming soon"><Youtube/></button>
              <button type="button" disabled aria-label="500px — coming soon"><span>500</span></button>
            </div>
            <p className="ct-status">Social links coming soon.</p>
          </div>
        </section>
      </div>
      <section className="ct-benefits" aria-label="The Iradora experience">
        {benefits.map(({Icon,title,description})=><div className="ct-benefit" key={title}>
          <Icon size={48} strokeWidth={1.45} aria-hidden="true"/>
          <div><h3>{title}</h3><p>{description}</p></div>
        </div>)}
      </section>
      <p className="ct-preview">Design preview · Enquiry delivery and contact channels are not yet configured. Background imagery is illustrative.</p>
    </div>
  </article>;
}
