import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Gallery from "@/components/iradora/Gallery";
import { PreviewNote } from "@/components/iradora/Site";
import "./portfolio.css";

export const metadata = { title: "Portfolio" };

export default function Portfolio() {
  return <div className="ir-portfolio-page">
    <section className="pf-hero" aria-labelledby="pf-title">
      <div className="pf-hero-copy">
        <p className="pf-kicker">Our Portfolio</p>
        <h1 id="pf-title">Selected <em>Work</em></h1>
        <p className="pf-intro">A curated collection of visual stories — people, animals, places and moments, captured with purpose, emotion and artistry.</p>
      </div>
    </section>
    <section className="pf-content" aria-label="Photography portfolio">
      <Gallery />
      <PreviewNote />
    </section>
    <section className="pf-booking" aria-labelledby="pf-booking-title">
      <div>
        <p className="pf-kicker">Let's create your story</p>
        <h2 id="pf-booking-title">Your Story, Captured</h2>
        <p>Interested in a session or a custom project?<br/>Let's bring your vision to life.</p>
      </div>
      <Link href="/#contact" className="ir-btn">Book a Session <ArrowRight size={16}/></Link>
    </section>
  </div>;
}
