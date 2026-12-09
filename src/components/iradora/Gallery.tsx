"use client";
import { useState } from "react";
import Link from "next/link";
import { LayoutGrid, PawPrint, UserRound, Heart, Mountain, Layers, ChevronDown } from "lucide-react";
import { photos } from "./data";

const filters = [
  { label: "All Work", value: "All Work", Icon: LayoutGrid },
  { label: "Animals", value: "Animals", Icon: PawPrint },
  { label: "Portraits", value: "Portraits", Icon: UserRound },
  { label: "Weddings", value: "Weddings & Events", Icon: Heart },
  { label: "Nature & Landscape", value: "Landscape & Nature", Icon: Mountain },
  { label: "Projects", value: "Creative", Icon: Layers },
];
const featuredOrder = ["in-motion", "portrait-study", "together", "companion", "celebration", "golden-hour"];
const ordered = [...photos].sort((a,b) => {
  const rank = (id: string) => {const index=featuredOrder.indexOf(id);return index<0?featuredOrder.length:index;};
  return rank(a.id)-rank(b.id);
});

export default function Gallery() {
  const [category, setCategory] = useState("All Work");
  const [extra, setExtra] = useState(0);
  const items = category === "All Work" ? ordered : ordered.filter(p => p.category === category);
  const desktopLimit = 11 + extra;
  const mobileLimit = 8 + extra;
  return <>
    <div className="pf-filters" role="group" aria-label="Filter portfolio">
      {filters.map(({label,value,Icon}) => <button key={value} type="button" className={category===value?"selected":""}
        aria-pressed={category===value} onClick={() => {setCategory(value);setExtra(0);}}>
        <Icon size={20} strokeWidth={1.5} aria-hidden="true"/><span>{label}</span>
      </button>)}
    </div>
    <p className="pf-sr" role="status">{items.length} photographs in {category}</p>
    {items.length > 0 ? <div className="pf-gallery">
      {items.slice(0,desktopLimit).map((photo,index) => <Link className={"pf-tile"+(index>=mobileLimit?" pf-mobile-hidden":"")} href={"/portfolio/"+photo.id}
        key={photo.id} aria-label={photo.title}>
        <img src={photo.src} alt={"Illustrative preview: "+photo.title} loading={index<4?"eager":"lazy"} />
      </Link>)}
    </div> : <div className="pf-empty"><p>No photographs in this collection yet.</p><button className="ir-btn outline" onClick={()=>{setCategory("All Work");setExtra(0);}}>View all work</button></div>}
    {items.length > mobileLimit && <div className={"pf-more"+(items.length<=desktopLimit?" pf-more-mobile":"")}>
      <button type="button" className="ir-btn outline" onClick={()=>setExtra(n=>n+8)}>Load More Work <ChevronDown size={17}/></button>
    </div>}
  </>;
}
