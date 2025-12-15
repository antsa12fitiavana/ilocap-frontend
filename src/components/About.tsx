import { Card, CardContent } from "@/components/ui/card";
import { Globe, Users, Megaphone, Bot, Target, FileText, ShoppingCart, BookOpen } from "lucide-react";

const About = () => {
  const targetClients = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Entreprises & institutions",
      description: "Organisations en quête d'une identité digitale forte, de supports de communication efficaces ou d'un parcours client optimisé.",
    },
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: "Acteurs du e-commerce",
      description: "Commerçants ou marques souhaitant lancer ou améliorer leur boutique en ligne, automatiser leurs ventes ou renforcer leur présence digitale.",
    },
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Tourisme & culture",
      description: "Structures culturelles, muséales ou touristiques désireuses de mieux valoriser leur offre et faciliter l'accès à leurs services.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Startups, ONG & associations",
      description: "Organisations en phase de lancement ou à mission sociale à la recherche de solutions numériques accessibles, intuitives et sur mesure.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Cabinets spécialisés",
      description: "Cabinets juridiques, avocats, bureaux d'études, consultants ou professionnels indépendants souhaitant structurer leur présence digitale.",
    },
    {
      icon: <Megaphone className="w-6 h-6" />,
      title: "Acteurs économiques",
      description: "Commerces de proximité, prestataires de services, professionnels du tourisme, organisateurs d'événements, indépendants, collectivités.",
    },
  ];

  return (
    <section id="about" className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
            Pour qui travaillons-nous ?
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl mx-auto mb-6">
            Nos solutions s'adressent à une diversité d'acteurs, tous unis par le désir
            de transformer leur présence digitale et d'atteindre leurs objectifs de croissance.
          </p>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl mx-auto">
            Visibilité, référencement optimisé, billetterie, réservations, génération de leads :
            nous adaptons nos services à vos besoins spécifiques.
          </p>
        </div>

        {/* Target Clients Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {targetClients.map((item, index) => (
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

        {/* Our Team Section */}
        <div className="mt-20 bg-primary text-primary-foreground rounded-3xl p-12 animate-slide-up">
          <h3 className="text-3xl font-playfair font-bold mb-8 text-center">
            Notre Équipe
          </h3>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-foreground/20 mb-4">
                <Target className="w-8 h-8 text-primary-foreground" />
              </div>
              <h4 className="text-xl font-playfair font-semibold mb-2">Concepteurs stratégiques</h4>
              <p className="text-sm opacity-90">Structurent votre positionnement et vos objectifs.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-foreground/20 mb-4">
                <Bot className="w-8 h-8 text-primary-foreground" />
              </div>
              <h4 className="text-xl font-playfair font-semibold mb-2">Créatifs et designers</h4>
              <p className="text-sm opacity-90">Donnent forme à vos idées et renforcent votre identité visuelle.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-foreground/20 mb-4">
                <Globe className="w-8 h-8 text-primary-foreground" />
              </div>
              <h4 className="text-xl font-playfair font-semibold mb-2">Développeurs</h4>
              <p className="text-sm opacity-90">Traduisent vos besoins en outils fonctionnels et intuitifs.</p>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-foreground/20 mb-4">
                <Users className="w-8 h-8 text-primary-foreground" />
              </div>
              <h4 className="text-xl font-playfair font-semibold mb-2">Opérationnels BPO</h4>
              <p className="text-sm opacity-90">Vous aident à optimiser votre temps et vos ressources.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;