import { Hero } from "@/components/home/Hero";
import { Photography } from "@/components/home/Photography";
import { Values } from "@/components/home/Values";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  return <>
    <Hero />
    <Photography />
    <Values />
    <About />
    <Contact />
  </>;
}
