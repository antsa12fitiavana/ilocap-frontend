import { Card, CardContent } from "@/components/ui/card";
import { Target, Cpu, Sparkles, Award, Users, Globe, Zap, Heart } from "lucide-react";

const Values = () => {
  const values = [
    {
      icon: <Target className="w-10 h-10" />,
      title: "Pertinence",
      description:
        "Des solutions ancrées dans vos réalités, adaptées à vos besoins spécifiques.",
    },
    {
      icon: <Cpu className="w-10 h-10" />,
      title: "Technicité",
      description:
        "Un développement robuste, agile et évolutif pour soutenir durablement vos opérations.",
    },
    {
      icon: <Sparkles className="w-10 h-10" />,
      title: "Créativité",
      description:
        "Des expériences visuelles pensées pour captiver, valoriser votre identité et renforcer l'engagement.",
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Excellence opérationnelle",
      description:
        "Une exécution fluide et structurée, assurant un passage rapide de l'idée à l'impact mesurable.",
    },
  ];

  const caseStudies = [
    {
      icon: <Users className="w-8 h-8" />,
      title: "MSuite",
      description: "Plateforme collaborative tout-en-un intégrant gestion de projet, CRM et ERP.",
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "MS - Legal",
      description: "Solution dédiée à la gestion des affaires juridiques, pour centraliser, suivre et optimiser le traitement des dossiers.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Plateformes e-commerce",
      description: "MoraMarket.mg, Bon Plan Online, Primimport, EspaMada - solutions complètes de vente en ligne.",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Plateformes spécialisées",
      description: "Job career, Listeo, CoursNet, BossUp - solutions sur mesure pour divers secteurs.",
    },
  ];

  return (
    <section id="values" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
            Nos{" "}
            <span className="text-transparent bg-clip-text bg-gradient-accent">
              atouts-clés
            </span>{" "}
            pour vous faire réussir
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl mx-auto">
            Quatre piliers qui définissent notre approche et guident chacune de
            nos actions.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {values.map((value, index) => (
            <Card
              key={index}
              className="bg-gradient-hero border-border hover:shadow-elegant transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-accent/20 text-accent mb-6">
                  {value.icon}
                </div>
                <h3 className="text-2xl font-playfair font-bold text-primary mb-4">
                  {value.title}
                </h3>
                <p className="text-muted-foreground font-inter leading-relaxed">
                  {value.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Case Studies Section */}
        <div className="bg-gradient-hero rounded-3xl p-12 animate-fade-in">
          <div className="text-center mb-12">
            <div className="flex justify-center mb-4">
              <Heart className="w-12 h-12 text-accent" />
            </div>
            <h3 className="text-3xl font-playfair font-bold text-primary mb-4">
              Réalisations & cas clients
            </h3>
            <p className="text-lg text-muted-foreground font-inter max-w-2xl mx-auto">
              Chaque projet est une rencontre, une idée à concrétiser, un défi à relever.
              Nous construisons des solutions qui aident nos clients à croître et à se démarquer dans leur secteur.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {caseStudies.map((caseStudy, index) => (
              <Card
                key={index}
                className="bg-background border-border hover:shadow-elegant transition-all duration-300"
              >
                <CardContent className="p-6">
                  <div className="text-accent mb-4">{caseStudy.icon}</div>
                  <h4 className="text-lg font-playfair font-semibold text-primary mb-2">
                    {caseStudy.title}
                  </h4>
                  <p className="text-sm text-muted-foreground font-inter">
                    {caseStudy.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground font-inter text-sm">
              Et bien d'autres projets : Yunka Retreat, Greenvillage.fr, création de contenus,
              et bien plus encore...
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Values;