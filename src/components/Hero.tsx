import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Hero = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Digital workspace"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/85 to-background/70"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="max-w-3xl animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-6 h-6 text-accent" />
            <span className="text-accent font-inter font-medium">iloCap / Nano</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-playfair font-bold text-primary mb-6 leading-tight">
            Le Digital avec{" "}
            <span className="text-transparent bg-clip-text bg-gradient-accent">
              du Sens
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-foreground/80 font-inter mb-8 leading-relaxed">
            Nous vous accompagnons dans une dynamique digitale accessible,
            durable, adaptée à vos enjeux. Gagnez en impact, simplifiez vos processus,
            renforcez votre présence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Button
              onClick={() => scrollToSection("services")}
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-inter font-medium rounded-full px-8 shadow-elegant"
            >
              Découvrir nos services
              <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button
              onClick={() => scrollToSection("contact")}
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground font-inter font-medium rounded-full px-8"
            >
              Consultation gratuite
            </Button>
          </div>
          
          {/* Quick Stats */}
          <div className="mt-12 pt-8 border-t border-border/30">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-2xl font-playfair font-bold text-primary">100%</p>
                <p className="text-sm text-muted-foreground font-inter">Solutions sur-mesure</p>
              </div>
              <div>
                <p className="text-2xl font-playfair font-bold text-primary">24/7</p>
                <p className="text-sm text-muted-foreground font-inter">Support client</p>
              </div>
              <div>
                <p className="text-2xl font-playfair font-bold text-primary">40%</p>
                <p className="text-sm text-muted-foreground font-inter">Gain de temps moyen</p>
              </div>
              <div>
                <p className="text-2xl font-playfair font-bold text-primary">∞</p>
                <p className="text-sm text-muted-foreground font-inter">Possibilités digitales</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;