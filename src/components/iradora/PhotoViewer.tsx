"use client";

import {useEffect,useRef} from "react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {ChevronLeft,ChevronRight,Maximize,X} from "lucide-react";
import {photos} from "./data";

export default function PhotoViewer({id}:{id:string}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const expand = useRef<HTMLButtonElement>(null);
  const router = useRouter();
  const index = photos.findIndex(photo => photo.id === id);
  const photo = photos[index];
  const previous = photos[(index+photos.length-1)%photos.length];
  const next = photos[(index+1)%photos.length];

  useEffect(() => {
    if (!photo || photos.length < 2) return;
    function onKey(event:KeyboardEvent) {
      if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || dialog.current?.open) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT|BUTTON|A)$/.test(target.tagName))) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        router.push("/portfolio/"+previous.id);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        router.push("/portfolio/"+next.id);
      }
    }
    window.addEventListener("keydown",onKey);
    return () => window.removeEventListener("keydown",onKey);
  },[photo,previous,next,router]);

  if (!photo) return null;
  return <div className="pd-visual">
    <div className="pd-viewer">
      <div className="pd-image-ambient" style={{backgroundImage:"url("+photo.src+")"}} aria-hidden="true"/>
      <img className="pd-main-image" src={photo.src} alt={photo.title+" (illustrative preview)"} fetchPriority="high"/>
      {photos.length>1 && <>
        <Link className="pd-arrow pd-previous" href={"/portfolio/"+previous.id} aria-label="Previous photograph"><ChevronLeft size={23}/></Link>
        <Link className="pd-arrow pd-next" href={"/portfolio/"+next.id} aria-label="Next photograph"><ChevronRight size={23}/></Link>
      </>}
      <button ref={expand} type="button" className="pd-expand" aria-label="Open full-screen photograph" onClick={()=>dialog.current?.showModal()}><Maximize size={20}/></button>
    </div>
    <dialog ref={dialog} className="pd-dialog" aria-label={"Full-screen photograph: "+photo.title} onClose={()=>expand.current?.focus()} onClick={event=>{if(event.target===event.currentTarget)dialog.current?.close();}}>
      <div className="pd-dialog-inner">
        <button type="button" aria-label="Close full-screen photograph" onClick={()=>dialog.current?.close()}><X size={25}/></button>
        <img src={photo.src} alt={photo.title+" (illustrative preview)"}/>
      </div>
    </dialog>
  </div>;
}
