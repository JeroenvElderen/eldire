export type Photo = { src: string; alt: string; position?: string; fallback?: string };
export type Service = { id: string; title: string; description: string; status: "available" | "soon"; photo: Photo };

// Reference-design images are temporary illustrations. Replace them with
// authorised original photographs before launch. The hero is bundled locally;
// remote previews remain fallbacks for service and gallery imagery.
function photo(file: string, id: string, alt: string, width = 900, position = "center"): Photo {
  return { src: "/images/" + file + ".webp", fallback: "https://images.unsplash.com/" + id + "?auto=format&fit=crop&w=" + width + "&q=82", alt, position };
}
export const heroPhoto = photo("hero", "photo-1587300003388-59208cc962cb", "Illustrative dog portrait", 1800, "center 42%");
export const services: Service[] = [
  { id: "animals", title: "Dogs & Animals", description: "Companions in their element", status: "available", photo: photo("animals", "photo-1552053831-71594a27632d", "Illustrative golden retriever portrait") },
  { id: "portraits", title: "Portraits", description: "Authentic. Expressive. You.", status: "soon", photo: photo("portraits", "photo-1534528741775-53994a69da69", "Illustrative portrait") },
  { id: "weddings", title: "Weddings", description: "Love stories beautifully told", status: "soon", photo: photo("weddings", "photo-1519741497674-611481863552", "Illustrative wedding couple") },
  { id: "events", title: "Events", description: "The moments that bring people together", status: "soon", photo: photo("events", "photo-1506157786151-b8491531f063", "Illustrative event photography") },
];
export const portfolio: Photo[] = [
  photo("gallery-dog", "photo-1548199973-03cce0bbc87b", "Illustrative dog action photograph"),
  photo("gallery-portrait", "photo-1534528741775-53994a69da69", "Illustrative future portrait collection"),
  photo("gallery-wedding", "photo-1519741497674-611481863552", "Illustrative future wedding collection"),
  photo("animals", "photo-1552053831-71594a27632d", "Illustrative dog portrait"),
  photo("events", "photo-1506157786151-b8491531f063", "Illustrative future event collection"),
];
