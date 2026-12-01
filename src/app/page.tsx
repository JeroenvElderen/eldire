import { Hero } from "@/components/home/Hero";
import { Photography } from "@/components/home/Photography";
import { Values } from "@/components/home/Values";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { About } from "@/components/home/About";
import { Experience } from "@/components/home/Experience";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  return <>
    <Hero />
    <Photography />
    <Values />
    <FeaturedWork />
    <About />
    <Experience />
    <Contact />
  </>;
}
