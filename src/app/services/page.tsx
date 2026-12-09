import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, PawPrint, Mountain, UserRound, Heart, Leaf, Camera, Layers, MapPin } from "lucide-react";
import { disciplines } from "@/components/iradora/data";
import { PreviewNote } from "@/components/iradora/Site";
import "./services.css";

export const metadata:Metadata = {title:"Services",description:"Explore Iradora Photography's creative and tailored photography services in Wicklow, Ireland."};

const cards = [
  {id:"animals",Icon:PawPrint,description:"Natural, expressive photography celebrating animal personality."},
  {id:"landscape",Icon:Mountain,description:"An exploration of place, atmosphere and the natural world."},
  {id:"portraits",Icon:UserRound,description:"Authentic imagery for individuals and couples."},
  {id:"weddings",Icon:Heart,description:"Meaningful moments and stories that connect us."},
  {id:"creative",Icon:Leaf,description:"Conceptual and themed photography with a unique vision."},
];
const values = [
  {Icon:Camera,title:"Creative Vision",description:"A considered photographic approach"},
  {Icon:Layers,title:"Tailored Sessions",description:"Designed around the subject"},
  {Icon:Heart,title:"Authentic Moments",description:"Character and connection"},
  {Icon:MapPin,title:"Ireland Based",description:"Wicklow, Ireland"},
];

export default function Services() {
  return <article className="ir-services-page">
    <section className="sv-hero" aria-labelledby="sv-title">
      <div className="sv-hero-landscape" aria-hidden="true"/>
      <div className="sv-hero-dog" aria-hidden="true"/>
      <div className="sv-hero-shade" aria-hidden="true"/>
      <div className="sv-hero-copy">
        <p className="sv-kicker">Photography Services</p>
        <h1 id="sv-title">Tailored Sessions<br/><em>For Every Story</em></h1>
        <p className="sv-intro">Professional photography services, designed around people, pets, and the moments that matter most.</p>
        <div className="sv-actions">
          <Link className="ir-btn sv-primary" href="/#contact">Book a Session <ArrowRight size={17}/></Link>
          <a className="ir-btn outline" href="#sv-disciplines">Explore Services</a>
        </div>
      </div>
    </section>

    <section id="sv-disciplines" className="sv-catalogue" aria-label="Explore photography services">
      <div className="sv-masonry">
        {cards.map(({id,Icon,description}) => {
          const service=disciplines.find(item=>item.id===id);
          if(!service) return null;
          return <Link key={id} href={"/services/"+id} className={"sv-card sv-card-"+id} aria-label={service.title}>
            <img src={service.src} alt="" className="sv-card-image" loading="eager"/>
            <div className="sv-card-gradient" aria-hidden="true"/>
            <div className="sv-card-content">
              <Icon className="sv-card-icon" size={40} strokeWidth={1.35} aria-hidden="true"/>
              <h2>{service.title}</h2>
              <p>{description}</p>
              <span className="sv-card-arrow" aria-hidden="true"><ArrowRight size={19}/></span>
            </div>
          </Link>;
        })}
      </div>
    </section>

    <section className="sv-values" aria-label="Our photography approach">
      {values.map(({Icon,title,description})=><div className="sv-value" key={title}>
        <Icon size={34} strokeWidth={1.45} aria-hidden="true"/>
        <div><h3>{title}</h3><p>{description}</p></div>
      </div>)}
    </section>

    <section className="sv-booking" aria-labelledby="sv-booking-title">
      <div className="sv-booking-copy">
        <p className="sv-kicker">Let's Create Your Story</p>
        <h2 id="sv-booking-title">Bring Your Vision to Life</h2>
        <p>Enquire today and let's plan something unique together.</p>
      </div>
      <Link href="/#contact" className="ir-btn sv-primary">Book a Session <ArrowRight size={17}/></Link>
    </section>

    <div className="sv-note"><PreviewNote/><p>Service availability and packages will be confirmed before bookings open.</p></div>
  </article>;
}
