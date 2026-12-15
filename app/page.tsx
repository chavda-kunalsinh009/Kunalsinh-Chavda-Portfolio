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
      <Rule />
      <Services />
      <Rule />
      <Projects />
      <Rule />
      <Process />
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
