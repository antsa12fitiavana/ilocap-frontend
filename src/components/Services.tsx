import { Card, CardContent } from "@/components/ui/card";
import {
  Sparkles,
  TrendingUp,
  Target,
  Zap,
  Heart,
  Brain,
  Palette,
  BarChart3,
  Globe,
  Users,
  Megaphone,
  ShoppingCart,
  Camera,
  Gamepad2,
  FileText,
  MessageSquare,
} from "lucide-react";

const Services = () => {
  const mainServices = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Renforcer votre présence",
      description:
        "Attirez plus de visibilité, plus de clients. Nous bâtissons des stratégies digitales sur mesure pour vous faire rayonner, ici comme ailleurs.",
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Valoriser votre identité",
      description:
        "Faites vivre vos valeurs à travers un design fort et cohérent. Nous révélons ce qui vous rend unique.",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Améliorer vos performances",
      description:
        "Des outils concrets pour générer des résultats mesurables, accélérer votre croissance et piloter votre activité en temps réel.",
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Optimiser vos opérations",
      description:
        "Gagnez du temps, réduisez vos coûts. Nous automatisons vos processus avec des solutions adaptées à vos méthodes de travail.",
    },
  ];

  const aiServices = [
    {
      icon: <Brain className="w-6 h-6" />,
      title: "Analyse prédictive",
      description:
        "Nous anticipons les évolutions de votre secteur pour guider vos choix décisifs. Notre technologie prédictive révèle les opportunités de développement inexploitées.",
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Automatisation du service client",
      description:
        "Transformez et individualisez votre assistance clientèle avec nos assistants virtuels évolués, plateformes engageantes et systèmes d'analyse des usages.",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Intégration de données",
      description:
        "Nous valorisons vos données pour mieux décider et agir plus vite. Nous unifions vos sources d'information et mettons en place des systèmes performants.",
    },
  ];

  const digitalPlatforms = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Applications sur mesure",
      description:
        "Interfaces spécifiquement élaborées pour votre contexte professionnel : saisies intelligentes, visualisations décisionnelles, plateformes de pilotage dédiées.",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Extranets collaboratifs",
      description:
        "Plateformes collaboratives pour améliorer la communication interne et le partage d'informations. Accès sécurisé aux ressources utiles.",
    },
    {
      icon: <ShoppingCart className="w-6 h-6" />,
      title: "Commerce Digital",
      description:
        "Plateformes marchandes puissantes, adaptatives et focalisées sur la satisfaction client. Solutions transactionnelles, pilotage des inventaires.",
    },
  ];

  const designContent = [
    {
      icon: <Palette className="w-6 h-6" />,
      title: "Graphisme sur-mesure",
      description:
        "Création de visuels (bannières, réseaux sociaux, présentations, UI/UX, chartes graphiques) et illustrations spécialisées.",
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Contenus multimédia",
      description:
        "Vidéos, podcasts, animations, capsules audio, contenus rédactionnels adaptés à vos canaux.",
    },
    {
      icon: <Megaphone className="w-6 h-6" />,
      title: "Landing pages",
      description:
        "Pages ciblées pour convertir vos visiteurs en clients. Claires, orientées action et optimisées pour la conversion.",
    },
  ];

  const additionalServices = [
    {
      icon: <Gamepad2 className="w-6 h-6" />,
      title: "Gamification & fidélisation",
      description: "Expériences interactives, mécaniques de fidélité, gamification.",
    },
    {
      icon: <FileText className="w-6 h-6" />,
      title: "Externalisation (BPO)",
      description: "Qualification de fichiers, transcription, saisie de données.",
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Publicité ciblée",
      description: "Campagnes sur Google, Facebook, Instagram, LinkedIn.",
    },
  ];

  return (
    <section id="services" className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
            Construire ensemble votre{" "}
            <span className="text-transparent bg-clip-text bg-gradient-accent">
              succès digital
            </span>
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl mx-auto">
            Gagnez en impact, simplifiez vos processus, renforcez votre
            présence : voici les leviers concrets que nous activons à vos
            côtés.
          </p>
        </div>

        {/* Main Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {mainServices.map((service, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:shadow-elegant transition-all duration-300 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8">
                <div className="text-accent mb-4">{service.icon}</div>
                <h3 className="text-2xl font-playfair font-semibold text-primary mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground font-inter leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* AI Services Section */}
        <div className="bg-secondary/50 rounded-3xl p-8 md:p-12 animate-fade-in mb-12">
          <div className="flex items-center gap-3 mb-8">
            <Brain className="w-8 h-8 text-accent" />
            <h3 className="text-3xl font-playfair font-bold text-primary">
              Solutions d'IA sur-mesure
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {aiServices.map((service, index) => (
              <div
                key={index}
                className="bg-background rounded-2xl p-6 hover:shadow-soft transition-all duration-300"
              >
                <div className="text-accent mb-3">{service.icon}</div>
                <h4 className="text-xl font-playfair font-semibold text-primary mb-2">
                  {service.title}
                </h4>
                <p className="text-muted-foreground font-inter text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Platforms Section */}
        <div className="bg-background rounded-3xl p-8 md:p-12 animate-fade-in mb-12">
          <div className="flex items-center gap-3 mb-8">
            <Globe className="w-8 h-8 text-accent" />
            <h3 className="text-3xl font-playfair font-bold text-primary">
              Plateformes digitales sur-mesure
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {digitalPlatforms.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-hero rounded-2xl p-6 hover:shadow-soft transition-all duration-300"
              >
                <div className="text-accent mb-3">{service.icon}</div>
                <h4 className="text-xl font-playfair font-semibold text-primary mb-2">
                  {service.title}
                </h4>
                <p className="text-muted-foreground font-inter text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Design & Content Section */}
        <div className="bg-secondary/50 rounded-3xl p-8 md:p-12 animate-fade-in mb-12">
          <div className="flex items-center gap-3 mb-8">
            <Palette className="w-8 h-8 text-accent" />
            <h3 className="text-3xl font-playfair font-bold text-primary">
              Conception et production de design & contenus engageants
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {designContent.map((service, index) => (
              <div
                key={index}
                className="bg-background rounded-2xl p-6 hover:shadow-soft transition-all duration-300"
              >
                <div className="text-accent mb-3">{service.icon}</div>
                <h4 className="text-xl font-playfair font-semibold text-primary mb-2">
                  {service.title}
                </h4>
                <p className="text-muted-foreground font-inter text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Services Section */}
        <div className="bg-background rounded-3xl p-8 md:p-12 animate-fade-in mb-12">
          <div className="flex items-center gap-3 mb-8">
            <Zap className="w-8 h-8 text-accent" />
            <h3 className="text-3xl font-playfair font-bold text-primary">
              Services digitaux complets
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-hero rounded-2xl p-6 hover:shadow-soft transition-all duration-300"
              >
                <div className="text-accent mb-3">{service.icon}</div>
                <h4 className="text-xl font-playfair font-semibold text-primary mb-2">
                  {service.title}
                </h4>
                <p className="text-muted-foreground font-inter text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Sense Section */}
        <div className="mt-16 text-center bg-primary text-primary-foreground rounded-3xl p-12 animate-slide-up">
          <div className="flex justify-center mb-4">
            <Heart className="w-12 h-12" />
          </div>
          <h3 className="text-3xl font-playfair font-bold mb-4">
            Donner du sens au digital
          </h3>
          <p className="text-lg font-inter max-w-2xl mx-auto opacity-90">
            Nous croyons en un numérique qui sert vos objectifs humains,
            sociaux ou sociétaux. Concret, accessible, aligné avec vos valeurs.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Services;