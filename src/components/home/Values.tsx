import { Leaf, Gem, Camera, Infinity as InfinityIcon } from "lucide-react";
import styles from "./home.module.css";
const values = [
  { icon: Leaf, title: "Natural & Authentic", copy: "Real moments, true character" },
  { icon: Gem, title: "Creative & Versatile", copy: "From pets to people, and beyond" },
  { icon: Camera, title: "Thoughtful Artistry", copy: "Thoughtful, detailed, timeless" },
  { icon: InfinityIcon, title: "Lasting Memories", copy: "Images to cherish for a lifetime" },
];
export function Values() {
  return <section aria-label="Our photographic approach" className={styles.values}>
    {values.map(({icon: Icon,title,copy}) => <div key={title} className={styles.value}><Icon size={28} strokeWidth={1.3}/><h3>{title}</h3><p>{copy}</p></div>)}
  </section>;
}
