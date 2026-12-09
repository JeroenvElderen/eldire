import Link from "next/link";
import { ArrowDown, ArrowRight, CalendarDays, Camera, Layers, PawPrint, Mountain, UserRound, Heart, Sparkles } from "lucide-react";
import { photos, disciplines } from "./data";
import { Button, PreviewNote } from "./Site";

const shortcuts = [
  { title: "Portfolio", subtitle: "Explore my work", href: "/portfolio", Icon: Camera },
  { title: "Services", subtitle: "Tailored photography", href: "/services", Icon: Layers },
  { title: "The Experience", subtitle: "Relaxed & natural", href: "/about", Icon: PawPrint },
  { title: "Book a Session", subtitle: "Let's create together", href: "/#contact", Icon: CalendarDays },
];
const featured = ["in-motion", "portrait-study", "together", "companion"].map(id => photos.find(photo => photo.id === id)!);
const serviceIcons = { animals: PawPrint, landscape: Mountain, portraits: UserRound, weddings: Heart, creative: Sparkles };

export default function MobileHome() {
  return <div className="ir-mobile-home">
    <section className="mh-hero" aria-labelledby="mh-title">
      <div className="mh-hero-art" aria-hidden="true"/>
      <div className="mh-arc" aria-hidden="true"/>
      <div className="mh-hero-copy">
        <p className="mh-kicker">Iradora Photography</p>
        <h1 id="mh-title">Capturing<br/><em>Connections</em></h1>
        <p className="mh-intro">A visual story of personality, emotion and the bonds we share.</p>
        <div className="mh-hero-buttons">
          <Button href="/portfolio">View Portfolio</Button>
          <Button href="/services" outline>Our Services</Button>
        </div>
      </div>
      <a href="#mh-work" className="mh-scroll" aria-label="Scroll to selected work"><ArrowDown size={16}/></a>
    </section>
    <section id="mh-work" className="mh-work" aria-label="Selected photography">
      <div className="mh-gallery">
        {featured.map(photo => <Link className="mh-angle" key={photo.id} href={"/portfolio/" + photo.id} aria-label={photo.title}>
          <img src={photo.src} alt={"Illustrative preview: " + photo.title}/>
        </Link>)}
      </div>
      <PreviewNote/>
    </section>
    <nav className="mh-shortcuts" aria-label="Explore Iradora">
      {shortcuts.map(({title,subtitle,href,Icon}) => <Link href={href} key={title}>
        <Icon size={25} strokeWidth={1.35}/>
        <span><strong>{title}</strong><small>{subtitle}</small></span>
      </Link>)}
    </nav>
    <section className="mh-services" aria-labelledby="mh-services-title">
      <p className="mh-kicker">Photography services</p>
      <div className="mh-heading">
        <h2 id="mh-services-title">Tailored Sessions</h2>
        <Link href="/services">All services <ArrowRight size={14}/></Link>
      </div>
      <div className="mh-service-track" aria-label="Photography disciplines">
        {disciplines.map(service => {
          const Icon = serviceIcons[service.id as keyof typeof serviceIcons] || Camera;
          return <Link key={service.id} href={"/services/" + service.id} className="mh-service">
            <img src={service.src} alt="" loading="lazy"/>
            <div className="mh-service-copy">
              <Icon size={22} strokeWidth={1.35}/>
              <h3>{service.title}</h3>
              <span className="mh-service-arrow"><ArrowRight size={13}/></span>
            </div>
          </Link>;
        })}
      </div>
    </section>
    <section className="mh-about" aria-labelledby="mh-about-title">
      <div className="mh-angle mh-about-art"><img src="/images/gallery-dog.webp" alt="Illustrative outdoor photography" loading="lazy"/></div>
      <p className="mh-kicker">About Iradora</p>
      <h2 id="mh-about-title">The Photographer<br/>Behind the Lens</h2>
      <p className="mh-about-copy">I'm Jeroen van Elderen, the photographer behind Iradora. My work is inspired by curiosity, light and the unique stories of every subject.</p>
      <div className="mh-about-bottom"><span className="mh-signature">Jeroen van Elderen</span><Button href="/about" outline>Learn more</Button></div>
    </section>
    <section className="mh-booking" aria-labelledby="mh-booking-title">
      <div className="mh-booking-copy">
        <p className="mh-kicker">Let's create something unique</p>
        <h2 id="mh-booking-title">Book Your Session Today</h2>
        <Button href="/#contact">Book a Session</Button>
      </div>
    </section>
  </div>;
}
