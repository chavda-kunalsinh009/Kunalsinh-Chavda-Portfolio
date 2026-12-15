import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Process from "@/components/sections/Process";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Certifications from "@/components/sections/Certifications";
import Technology from "@/components/sections/Technology";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";
import StatsBand from "@/components/sections/StatsBand";
import Ticker from "@/components/sections/Ticker";
import CtaBand from "@/components/sections/CtaBand";
import AiReadiness from "@/components/sections/AiReadiness";

const Rule = () => (
  <div className="ed-container">
    <hr className="ed-rule" />
  </div>
);

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <StatsBand />
      <Ticker />
      <Services />
      <Rule />
      <Projects />
      <CtaBand />
      <Process />
      <Rule />
      <AiReadiness />
      <Rule />
      <About />
      <Rule />
      <Experience />
      <Rule />
      <Certifications />
      <Rule />
      <Technology />
      <Rule />
      <Faq />
      <Rule />
      <Contact />
      <Footer />
    </main>
  );
}
