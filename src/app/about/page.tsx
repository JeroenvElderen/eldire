import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Camera, PawPrint, Heart, Mountain, CircleCheck, MessageCircle, CalendarDays, SlidersHorizontal } from "lucide-react";
import { PreviewNote } from "@/components/iradora/Site";
import "./about.css";

export const metadata:Metadata = {title:"About the Photographer",description:"Meet Jeroen van Elderen, the photographer behind Iradora Photography, and discover his photographic approach and creative process."};

const specialties = [
  {Icon:Camera,title:"Portraits",description:"Real people, real emotion"},
  {Icon:PawPrint,title:"Animals",description:"Character and connection"},
  {Icon:Heart,title:"Weddings",description:"Your story, naturally told"},
  {Icon:Mountain,title:"Outdoor Stories",description:"Nature, adventure and life"},
];
const philosophy = [
  "Natural, authentic photography",
  "A calm and relaxed experience",
  "Attention to detail and composition",
  "A timeless, cinematic style",
  "Images with meaning and emotion",
];
const process = [
  {Icon:MessageCircle,title:"Connect",description:"We talk about your story, ideas and what's important to you."},
  {Icon:CalendarDays,title:"Plan",description:"A tailored session, at a location and time that fits."},
  {Icon:Camera,title:"Shoot",description:"A relaxed, enjoyable session where real moments unfold."},
  {Icon:SlidersHorizontal,title:"Craft",description:"Editing with care, creating images you'll love for years."},
];

export default function About() {
  return <article className="ir-about-page">
    <section className="ab-hero" aria-labelledby="ab-title">
      <div className="ab-hero-art" aria-hidden="true"/>
      <div className="ab-hero-shade" aria-hidden="true"/>
      <div className="ab-hero-copy">
        <p className="ab-kicker">About the Photographer</p>
        <h1 id="ab-title">A Photographer<br/>with a <em>Story to Tell</em></h1>
        <p className="ab-intro">Hi, I’m Jeroen van Elderen, the photographer behind Iradora Photography. I’m passionate about creating powerful, authentic images that tell real stories, capture genuine emotion and preserve the unique bond between people and the world around them.</p>
        <p className="ab-signature">Jeroen van Elderen</p>
      </div>
      <figure className="ab-mobile-portrait"><img src="/images/iradora-about-preview.webp" alt="Illustrative concept portrait of a photographer holding a camera at sunset" fetchPriority="high"/></figure>
    </section>

    <section className="ab-specialties" aria-label="Photographic interests">
      {specialties.map(({Icon,title,description})=><div className="ab-specialty" key={title}>
        <Icon size={43} strokeWidth={1.4} aria-hidden="true"/>
        <div><h2>{title}</h2><p>{description}</p></div>
      </div>)}
    </section>

    <div className="ab-content">
      <section className="ab-philosophy" aria-labelledby="ab-philosophy-title">
        <figure className="ab-lens" aria-label="Illustrative camera lens with sunset reflection">
          <div className="ab-lens-ring"><div className="ab-lens-glass"/></div>
        </figure>
        <div className="ab-philosophy-copy">
          <p className="ab-kicker">My Photography</p>
          <h2 id="ab-philosophy-title">More Than <em>Images</em></h2>
          <p>Photography, for me, is about connection — to people, animals, places and moments. I focus on natural light, real emotion and a timeless style, creating images that feel honest, expressive and lasting.</p>
        </div>
        <ul className="ab-checks">
          {philosophy.map(label=><li key={label}><CircleCheck size={26} strokeWidth={1.5} aria-hidden="true"/><span>{label}</span></li>)}
        </ul>
        <Link href="/#contact" className="ir-btn ab-primary ab-mobile-book">Book a Session <ArrowRight size={17}/></Link>
      </section>

      <section className="ab-process" aria-labelledby="ab-process-title">
        <h2 className="ab-kicker" id="ab-process-title">My Process</h2>
        <div className="ab-steps">
          {process.map(({Icon,title,description},index)=><div className="ab-step" key={title}>
            <Icon className="ab-step-icon" size={34} strokeWidth={1.5} aria-hidden="true"/>
            <h3>{index+1}. {title}</h3>
            <p>{description}</p>
            {index<process.length-1&&<ArrowRight className="ab-step-arrow" size={26} strokeWidth={1.5} aria-hidden="true"/>}
          </div>)}
        </div>
      </section>

      <section className="ab-vision" aria-labelledby="ab-vision-title">
        <div>
          <p className="ab-kicker">My Vision</p>
          <h2 id="ab-vision-title">Timeless Photography<br/><em>for Meaningful</em> Moments</h2>
        </div>
        <Link href="/#contact" className="ir-btn ab-primary">Book a Session <ArrowRight size={17}/></Link>
      </section>
      <div className="ab-note"><PreviewNote/><p>The photographer portrait is a generated concept illustration, not a photograph of Jeroen. The specialties and process describe the creative direction; session availability will be confirmed before bookings open.</p></div>
    </div>
  </article>;
}
