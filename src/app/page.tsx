import { Hero } from "@/components/home/Hero";
import { Photography } from "@/components/home/Photography";
import { Values } from "@/components/home/Values";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { DecorativeWave } from "@/components/home/DecorativeWave";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  return <>
    <Hero />
    <Photography />
    <Values />
    <FeaturedWork />
    <DecorativeWave />
    <About />
    <Contact />
  </>;
}
