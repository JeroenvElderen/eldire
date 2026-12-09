"use client";

import { UserRound, Mail, Tag, Phone, MessageSquare, ChevronDown, Send } from "lucide-react";

const interests = [
  {value:"animals",label:"Animal Photography",short:"Animal"},
  {value:"portraits",label:"Portraits",short:"Portraits"},
  {value:"weddings",label:"Weddings",short:"Weddings"},
  {value:"other",label:"Other",short:"Other"},
];

export default function ContactForm() {
  return <form className="ct-form" onSubmit={event=>event.preventDefault()} aria-describedby="ct-form-status">
    <div className="ct-fields">
      <label className="ct-field">
        <UserRound aria-hidden="true"/><span className="ct-sr">Your name</span>
        <input name="name" placeholder="Your Name" autoComplete="name" required maxLength={120}/>
      </label>
      <label className="ct-field">
        <Mail aria-hidden="true"/><span className="ct-sr">Your email</span>
        <input name="email" placeholder="Your Email" type="email" autoComplete="email" required maxLength={254}/>
      </label>
      <label className="ct-field ct-select">
        <Tag aria-hidden="true"/><span className="ct-sr">Subject</span>
        <select name="subject" defaultValue="" required>
          <option value="" disabled>Subject</option>
          <option value="general">General Enquiry</option>
          <option value="session">Photography Session</option>
          <option value="wedding">Wedding Enquiry</option>
          <option value="creative">Creative Project</option>
          <option value="other">Other</option>
        </select>
        <ChevronDown className="ct-chevron" aria-hidden="true"/>
      </label>
      <label className="ct-field">
        <Phone aria-hidden="true"/><span className="ct-sr">Phone (optional)</span>
        <input name="phone" placeholder="Phone (optional)" type="tel" autoComplete="tel" maxLength={40}/>
      </label>
      <label className="ct-field ct-textarea">
        <MessageSquare aria-hidden="true"/><span className="ct-sr">Your message</span>
        <textarea name="message" placeholder="Your Message..." rows={4} required maxLength={5000}/>
      </label>
    </div>
    <fieldset className="ct-interests">
      <legend className="ct-kicker">I'm Interested In</legend>
      <div className="ct-interest-grid">
        {interests.map(interest=><label key={interest.value}>
          <input type="checkbox" name="interest" value={interest.value} aria-label={interest.label}/>
          <span className="ct-interest-long">{interest.label}</span>
          <span className="ct-interest-short" aria-hidden="true">{interest.short}</span>
        </label>)}
      </div>
    </fieldset>
    <button className="ir-btn ct-send" type="submit" disabled aria-describedby="ct-form-status"><Send size={23} strokeWidth={1.7}/> Send Message</button>
    <p className="ct-status" id="ct-form-status">Enquiry form preview — sending will be enabled once contact details and delivery are configured.</p>
  </form>;
}
