import { Hero } from "@/components/home/Hero";
import { Photography } from "@/components/home/Photography";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { About } from "@/components/home/About";
import { Contact } from "@/components/home/Contact";

export default function HomePage() {
  return <>
    <Hero />
    <Photography />
    <FeaturedWork />
    <About />
    <Contact />
  </>;
}
