import { Card, CardContent } from "@/components/ui/card";
import { Globe, Users, Megaphone, Bot } from "lucide-react";

const About = () => {
  const expertise = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Plateformes digitales",
      description:
        "Sites web, applications mobiles et solutions e-commerce sur-mesure.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Stratégie de marque",
      description:
        "Analyse d'identité, définition de positionnement et proposition de valeur unique.",
    },
    {
      icon: <Megaphone className="w-6 h-6" />,
      title: "Marketing digital",
      description:
        "SEO, Google Ads, réseaux sociaux et création de contenu engageant.",
    },
    {
      icon: <Bot className="w-6 h-6" />,
      title: "Automatisation",
      description:
        "Processus métier optimisés pour gagner du temps et réduire les coûts.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="animate-slide-in">
            <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
              Une expertise{" "}
              <span className="text-transparent bg-clip-text bg-gradient-accent">
                complète
              </span>{" "}
              pour votre réussite
            </h2>
            <p className="text-lg text-muted-foreground font-inter mb-6 leading-relaxed">
              iloCap offre une gamme complète de services pour aider les
              entreprises à atteindre leurs objectifs commerciaux. De la
              stratégie de marque à l'automatisation des processus métier, nous
              proposons des solutions innovantes et personnalisées.
            </p>
            <p className="text-lg text-muted-foreground font-inter leading-relaxed">
              Notre approche combine technicité, créativité et excellence pour
              transformer votre vision en réalité digitale. Nous croyons en un
              numérique qui a du sens, aligné avec vos valeurs et vos ambitions.
            </p>
          </div>

          {/* Right Column - Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {expertise.map((item, index) => (
              <Card
                key={index}
                className="bg-background border-border hover:shadow-elegant transition-all duration-300 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/20 text-accent mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-lg font-playfair font-semibold text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-inter leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
