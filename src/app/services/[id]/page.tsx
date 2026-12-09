import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, PawPrint, Gem, Heart, Camera, Images, Sparkles } from "lucide-react";
import { disciplines, photos } from "@/components/iradora/data";
import { PreviewNote } from "@/components/iradora/Site";
import "./service-detail.css";

type PageProps = {params:Promise<{id:string}>};

export function generateStaticParams() {
  return disciplines.map(service=>({id:service.id}));
}

export async function generateMetadata({params}:PageProps):Promise<Metadata> {
  const {id}=await params;
  const service=disciplines.find(item=>item.id===id);
  return service?{title:service.title,description:service.description}:{title:"Photography service"};
}

const packages = [
  {title:"Essential",description:"Focused session",Icon:Camera},
  {title:"Signature",description:"Extended session",Icon:Images},
  {title:"Premium",description:"Tailored experience",Icon:Sparkles},
];

export default async function ServiceDetail({params}:PageProps) {
  const {id}=await params;
  const service=disciplines.find(item=>item.id===id);
  if(!service) notFound();
  const animal=id==="animals";
  const hero=animal?"/images/hero.webp":service.src;
  const titleWords=service.title.split(" ");
  const titleEnd=titleWords.length>1?titleWords.pop():null;
  const related=photos.filter(photo=>photo.category===service.category);
  const animalOrder=["in-motion","companion","golden-hour"];
  const gallery=animal?animalOrder.flatMap(key=>related.filter(photo=>photo.id===key)):related;
  const experience=animal
    ?"From playful puppies to loyal companions, I capture the unique character and emotion of your pet. Whether in the woods, at the beach or in your own garden, every session is designed to create timeless memories."
    :"Every subject has a story. Iradora's approach combines natural light, thoughtful composition and an individual creative perspective to capture meaningful moments. Each session concept can be tailored to the subject and setting.";
  const features=[
    {Icon:animal?PawPrint:Camera,label:"Natural & Authentic Style"},
    {Icon:Gem,label:animal?"Outdoor or Studio Sessions":"Tailored Session Concepts"},
    {Icon:Heart,label:"Photos You'll Treasure Forever"},
  ];

  return <article className="ir-service-detail">
    <section className="sd-hero" aria-labelledby="sd-title">
      <div className="sd-hero-art" style={{backgroundImage:"url("+hero+")"}} aria-hidden="true"/>
      <div className="sd-hero-shade" aria-hidden="true"/>
      <div className="sd-hero-copy">
        <Link className="sd-back" href="/services"><ArrowLeft size={16}/> Back to Services</Link>
        <p className="sd-kicker">Our Services</p>
        <h1 id="sd-title">{titleWords.join(" ")}{titleEnd&&<><br/><em>{titleEnd}</em></>}</h1>
        <p className="sd-lede">{service.description}</p>
        <div className="sd-actions">
          <Link className="ir-btn sd-primary" href="/#contact">Book a Session <ArrowRight size={17}/></Link>
          <Link className="ir-btn outline sd-contact" href="/#contact">Get in Touch</Link>
        </div>
      </div>
    </section>

    <div className="sd-content">
      <figure className="sd-mobile-image">
        <img src={hero} alt={"Illustrative preview of "+service.title} fetchPriority="high"/>
      </figure>
      <section className={"sd-experience"+(gallery.length?"":" sd-no-gallery")} aria-label="The photography experience">
        <div className="sd-experience-copy">
          <p className="sd-experience-text">{experience}</p>
          <ul className="sd-features">
            {features.map(({Icon,label})=><li key={label}><Icon size={28} strokeWidth={1.5} aria-hidden="true"/><span>{label}</span></li>)}
          </ul>
        </div>
        {gallery.length>0&&<div className={"sd-gallery sd-gallery-"+gallery.length} aria-label="Related illustrative photography">
          {gallery.map(photo=><Link className="sd-tile" href={"/portfolio/"+photo.id} key={photo.id} aria-label={photo.title}>
            <img src={photo.src} alt={"Illustrative preview: "+photo.title} loading="lazy"/>
          </Link>)}
        </div>}
      </section>

      <section className="sd-pricing" aria-labelledby="sd-pricing-title">
        <div className="sd-pricing-heading">
          <h2 id="sd-pricing-title">Packages &amp; Pricing</h2>
          <p>Flexible options for every session and occasion.</p>
        </div>
        <div className="sd-package-list">
          {packages.map(({title,description,Icon})=><div className="sd-package" key={title}>
            <Icon size={28} strokeWidth={1.45} aria-hidden="true"/>
            <div className="sd-package-copy"><h3>{title}</h3><p>{description}</p></div>
            <span className="sd-price">To be confirmed</span>
          </div>)}
        </div>
        <Link href="/#contact" className="ir-btn sd-primary sd-price-button">Book a Session <ArrowRight size={17}/></Link>
      </section>

      <section className="sd-booking" aria-labelledby="sd-booking-title">
        <div>
          <p className="sd-kicker">Ready to capture something special?</p>
          <h2 id="sd-booking-title">Let's create lasting memories together.</h2>
        </div>
        <Link href="/#contact" className="ir-btn sd-primary">Book a Session <ArrowRight size={17}/></Link>
      </section>
      <div className="sd-note"><PreviewNote/><p>{service.available?"Enquiries opening soon.":"This photography discipline is planned for a future launch."} Session packages, locations and prices are provisional.</p></div>
    </div>
  </article>;
}
