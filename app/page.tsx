import Hero from "@/components/Hero";
import About from "@/components/About";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import Services from "@/components/Services";
import Team from "@/components/Team";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import BlogExplorer from "@/components/BlogExplorer";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";

// Single-page landing: every nav link scrolls to one of these section ids.
export default function LandingPage() {
  return (
    <>
      <Hero />
      <div id="about" className="scroll-mt-24">
        <About />
        <Stats />
      </div>
      <Process />
      <div id="practice-areas" className="scroll-mt-24">
        <Services />
      </div>
      <div id="team" className="scroll-mt-24">
        <Team />
      </div>
      <div id="cases" className="scroll-mt-24">
        <Portfolio />
      </div>
      <div id="testimonials" className="scroll-mt-24">
        <Testimonials />
      </div>
      <div id="insights" className="scroll-mt-24">
        <BlogExplorer />
      </div>
      <div id="faq" className="scroll-mt-24">
        <Faq />
      </div>
      <div id="contact" className="scroll-mt-24">
        <Contact />
      </div>
    </>
  );
}
