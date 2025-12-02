import { Card, CardContent } from "@/components/ui/card";
import { Target, Cpu, Sparkles, Award } from "lucide-react";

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
      title: "Excellence",
      description:
        "Une exécution fluide et structurée, assurant un passage rapide de l'idée à l'impact mesurable.",
    },
  ];

  return (
    <section id="values" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
            Notre{" "}
            <span className="text-transparent bg-clip-text bg-gradient-accent">
              ADN
            </span>
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl mx-auto">
            Quatre piliers qui définissent notre approche et guident chacune de
            nos actions.
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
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
      </div>
    </section>
  );
};

export default Values;
