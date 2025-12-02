import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Values from "@/components/Values";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen font-inter">
      <Header />
      <main>
        <Hero />
        <Services />
        <Values />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
