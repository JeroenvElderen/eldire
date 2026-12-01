import type { Photo as PhotoData } from "@/data/photography";

export function Photo({ photo, priority = false, className }: { photo: PhotoData; priority?: boolean; className?: string }) {
  return <img className={className} src={photo.src} alt={photo.alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} decoding="async" style={{ objectPosition: photo.position }} />;
}
