import SiteHeader from "@/components/SiteHeader";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";
import SiteFooter from "@/components/SiteFooter";

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteHeader />
      <main>
        <Hero />
        <Clients />
        <Projects />
        <About />
        <Writing />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Index;
