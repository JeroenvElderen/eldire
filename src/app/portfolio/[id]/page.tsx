import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, PawPrint, Mountain, Sun, UserRound, Heart, Camera, Sparkles } from "lucide-react";
import { photos } from "@/components/iradora/data";
import PhotoViewer from "@/components/iradora/PhotoViewer";
import { PreviewNote } from "@/components/iradora/Site";
import "./photo-detail.css";

type PageProps = { params: Promise<{id:string}> };

export function generateStaticParams() {
  return photos.map(photo => ({id:photo.id}));
}

export async function generateMetadata({params}:PageProps):Promise<Metadata> {
  const {id} = await params;
  const photo = photos.find(item => item.id === id);
  return photo ? {title:photo.title,description:photo.description} : {title:"Photograph"};
}

export default async function Photo({params}:PageProps) {
  const {id} = await params;
  const photo = photos.find(item => item.id === id);
  if (!photo) notFound();

  const others = photos.filter(item => item.id !== id);
  const related = [
    ...others.filter(item => item.category === photo.category),
    ...others.filter(item => item.category !== photo.category),
  ].slice(0,6);
  // Editorial descriptors for illustrative preview images, not EXIF or booking records.
  // Replace these alongside the actual portfolio photographs.
  const contextById: Record<string, {label:string; Icon:typeof Camera}[]> = {
    "golden-hour": [{label:"Animal Photography",Icon:PawPrint},{label:"Outdoor Session",Icon:Mountain},{label:"Golden Hour",Icon:Sun}],
    "in-motion": [{label:"Animal Photography",Icon:PawPrint},{label:"Outdoor Session",Icon:Mountain},{label:"Action Photography",Icon:Camera}],
    "portrait-study": [{label:"Portrait Photography",Icon:UserRound},{label:"Expression & Character",Icon:Sparkles}],
    "together": [{label:"Wedding Photography",Icon:Heart},{label:"Connection & Emotion",Icon:Sparkles}],
    "companion": [{label:"Animal Photography",Icon:PawPrint},{label:"Animal Portrait",Icon:Camera}],
    "celebration": [{label:"Event Photography",Icon:Camera},{label:"Celebration",Icon:Sparkles}],
  };
  const context = contextById[photo.id] ?? [];
  const words = photo.title.split(" ");
  const last = words.length > 1 ? words.pop() : null;

  return <article className="ir-photo-detail">
    <Link href="/portfolio" className="pd-back"><ArrowLeft size={17}/> Back to Portfolio</Link>
    <div className="pd-main">
      <header className="pd-title">
        <p className="pd-kicker">Portfolio <span>/</span> {photo.category}</p>
        <h1>{words.join(" ")}{last && <> <em>{last}</em></>}</h1>
        <div className="pd-rule" aria-hidden="true"/>
      </header>
      <PhotoViewer id={id}/>
      <div className="pd-story">
        <p>{photo.description}</p>
        {context.length > 0 && <ul className="pd-context" aria-label="Photographic themes">{context.map(({label,Icon}) => <li key={label}><Icon size={28} strokeWidth={1.4} aria-hidden="true"/><span>{label}</span></li>)}</ul>}
      </div>
    </div>

    {related.length > 0 && <section className="pd-related" aria-labelledby="pd-related-title">
      <div className="pd-heading">
        <h2 id="pd-related-title">Related Works</h2>
        <Link href="/portfolio">View More <span className="pd-desktop-label">in Portfolio</span><ArrowRight size={17}/></Link>
      </div>
      <div className={"pd-masonry pd-count-"+related.length}>
        {related.map(item => <Link className="pd-tile" href={"/portfolio/"+item.id} key={item.id} aria-label={item.title}>
          <img src={item.src} alt={"Illustrative preview: "+item.title} loading="lazy"/>
        </Link>)}
      </div>
    </section>}

    <section className="pd-booking" aria-labelledby="pd-booking-title">
      <div className="pd-booking-copy">
        <p className="pd-kicker">Let's create your story</p>
        <h2 id="pd-booking-title">Inspired by This Image?</h2>
        <p>Let's create something just as special, together.</p>
      </div>
      <Link href="/#contact" className="ir-btn">Book a Session <ArrowRight size={16}/></Link>
    </section>
    <div className="pd-credit"><PreviewNote/></div>
  </article>;
}
