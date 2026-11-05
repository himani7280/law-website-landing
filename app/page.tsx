import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Stats />
      <Testimonials />
      <CtaBanner />
    </>
  );
}
