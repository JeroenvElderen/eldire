import type { Metadata } from "next";
import { CalendarDays, Heart, Zap } from "lucide-react";
import BookingFlow from "./BookingFlow";
import "./booking.css";

export const metadata:Metadata={title:"Book a Session",description:"Plan your next photography session with Iradora Photography in Wicklow, Ireland."};

const benefits=[
  {Icon:Zap,title:"Easy Booking",text:"A simple, step-by-step process."},
  {Icon:CalendarDays,title:"Flexible Scheduling",text:"Suggest a time that works for you."},
  {Icon:Heart,title:"A Personal Experience",text:"From first contact to final images."},
];

export default function Booking(){
  return <article className="ir-booking-page">
    <section className="bk-hero" aria-labelledby="bk-title">
      <div className="bk-art" aria-hidden="true"/>
      <div className="bk-copy">
        <p className="bk-kicker">Book a Session</p>
        <h1 id="bk-title">Let's Create<br/>Your <em>Next Shoot</em></h1>
        <p className="bk-intro">Choose your photography experience, a package that fits your vision, select a date and tell me more about your ideas. Simple, clear and personal.</p>
      </div>
    </section>
    <div className="bk-content">
      <BookingFlow/>
      <section className="bk-benefits" aria-label="The booking experience">
        {benefits.map(({Icon,title,text})=><div key={title}><Icon size={40} strokeWidth={1.5} aria-hidden="true"/><div><h2>{title}</h2><p>{text}</p></div></div>)}
      </section>
      <p className="bk-note">Booking preview · Dates are preferences, not confirmed availability. Prices and enquiry delivery are not yet configured. Imagery is illustrative.</p>
    </div>
  </article>;
}
