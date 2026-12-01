export type Photo = { src: string; alt: string; position?: string };
export type Service = { id: string; title: string; description: string; status: "available" | "soon"; photo: Photo };

// Temporary third-party preview photos, not Eldire's own work.
// Replace with authorised local images under /public/images before publication.
function preview(id: string, width: number) {
  return "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + width + "&q=82";
}

export const heroPhoto: Photo = {
  src: preview("photo-1587300003388-59208cc962cb", 2000),
  alt: "Dog in natural outdoor light", position: "center 45%",
};

export const services: Service[] = [
  { id: "animals", title: "Dogs & Animals", description: "Their character. Your connection.", status: "available", photo: { src: preview("photo-1552053831-71594a27632d", 720), alt: "Golden retriever portrait" } },
  { id: "portraits", title: "Portraits", description: "An honest reflection of you.", status: "soon", photo: { src: preview("photo-1534528741775-53994a69da69", 720), alt: "Editorial portrait" } },
  { id: "weddings", title: "Weddings", description: "The story of your day.", status: "soon", photo: { src: preview("photo-1519741497674-611481863552", 720), alt: "Wedding couple" } },
  { id: "events", title: "Events", description: "The moments that bring us together.", status: "soon", photo: { src: preview("photo-1506157786151-b8491531f063", 720), alt: "Atmospheric event lighting" } },
];

export const portfolio: Photo[] = [
  { src: preview("photo-1548199973-03cce0bbc87b", 1000), alt: "Dogs playing outdoors" },
  { src: preview("photo-1543466835-00a7907e9de1", 1000), alt: "Dog portrait" },
  { src: preview("photo-1537151625747-768eb6cf92b2", 1000), alt: "Dog in a natural setting" },
  { src: preview("photo-1517849845537-4d257902454a", 1000), alt: "Close-up dog portrait" },
];
