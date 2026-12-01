"use client";
import { useState } from "react";
import type { Photo as PhotoData } from "@/data/photography";
export function Photo({ photo, priority = false, className }: { photo: PhotoData; priority?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false);
  return <img className={className} src={failed && photo.fallback ? photo.fallback : photo.src} alt={photo.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" style={{ objectPosition: photo.position }} onError={() => setFailed(true)}/>;
}
