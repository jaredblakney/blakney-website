import Hero from "@/components/Hero";
import Soulprint from "@/components/Soulprint";
import Philosophy from "@/components/Philosophy";
import WhyItMatters from "@/components/WhyItMatters";
import TheWork from "@/components/TheWork";
import Process from "@/components/Process";
import Quote from "@/components/Quote";
import About from "@/components/About";
import Journal from "@/components/Journal";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Soulprint />
      <Quote />
      <Philosophy />
      <WhyItMatters />
      <TheWork />
      <Process />
      <About />
      <Journal />
      <Contact />
    </main>
  );
}
