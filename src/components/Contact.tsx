import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Phone, MapPin, Send, Globe } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive",
      });
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:8001/api/contact/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData), // {name, email, phone, message}
      });

      const data = await res.json();

      if (!res.ok) {
        toast({
          title: "Erreur",
          description: data.error || "Une erreur est survenue.",
          variant: "destructive",
        });
        return;
      }

      toast({
        title: "Message envoyé !",
        description: "Nous vous répondrons dans les plus brefs délais.",
      });

      setFormData({ name: "", email: "", phone: "", message: "" });
    } catch (err) {
      toast({
        title: "Erreur réseau",
        description: "Impossible de contacter le serveur.",
        variant: "destructive",
      });
    }
  };


  const contactInfo = [
    {
      icon: <Mail className="w-5 h-5" />,
      label: "Email",
      value: "sales@ilocap.counseloo.com",
      href: "mailto:sales@ilocap.counseloo.com",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Téléphone Madagascar",
      value: "+261 (0) 38 89 352 28",
      href: "tel:+261388935228",
    },
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Téléphone Madagascar",
      value: "+261 (0) 37 42 440 03",
      href: "tel:+261374244003",
    },
    {
      icon: <Globe className="w-5 h-5" />,
      label: "Site web",
      value: "ilocap.counseloo.com",
      href: "https://ilocap.counseloo.com",
    },
    {
      icon: <MapPin className="w-5 h-5" />,
      label: "Adresse",
      value: "Lot II Y 53 L, Antanimora, Bâtiment « Dina », Antananarivo 101, Madagascar",
      href: "#",
    },
  ];

  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-playfair font-bold text-primary mb-6">
            Parlons de votre{" "}
            <span className="text-transparent bg-clip-text bg-gradient-accent">
              projet
            </span>
          </h2>
          <p className="text-lg text-muted-foreground font-inter max-w-2xl mx-auto">
            Prêt à transformer votre présence digitale ? Contactez-nous pour
            discuter de vos objectifs. Consultation gratuite pour chaque nouveau projet.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-gradient-hero border-border shadow-elegant animate-slide-in">
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-inter font-medium text-foreground mb-2"
                  >
                    Nom complet *
                  </label>
                  <Input
                    id="name"
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="Jean Dupont"
                    className="bg-background border-border"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-inter font-medium text-foreground mb-2"
                  >
                    Email *
                  </label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="jean.dupont@exemple.com"
                    className="bg-background border-border"
                    required
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-inter font-medium text-foreground mb-2"
                  >
                    Téléphone
                  </label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="+261 38 89 352 28"
                    className="bg-background border-border"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-inter font-medium text-foreground mb-2"
                  >
                    Message *
                  </label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Parlez-nous de votre projet..."
                    rows={6}
                    className="bg-background border-border resize-none"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-inter font-medium rounded-full shadow-soft"
                >
                  Envoyer le message
                  <Send className="ml-2" size={18} />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8 animate-slide-up">
            <div>
              <h3 className="text-2xl font-playfair font-bold text-primary mb-6">
                Informations de contact
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.href}
                    className="flex items-start gap-4 p-4 bg-gradient-hero rounded-xl hover:shadow-soft transition-all duration-300"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-accent/20 text-accent flex-shrink-0">
                      {info.icon}
                    </div>
                    <div>
                      <p className="text-sm font-inter font-medium text-muted-foreground mb-1">
                        {info.label}
                      </p>
                      <p className="text-base font-inter text-foreground">
                        {info.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <Card className="bg-primary text-primary-foreground border-0 shadow-elegant">
              <CardContent className="p-8">
                <h3 className="text-2xl font-playfair font-bold mb-4">
                  Prêt à démarrer ?
                </h3>
                <p className="font-inter leading-relaxed opacity-90 mb-6">
                  Rejoignez les entreprises qui ont choisi iloCap pour
                  transformer leur présence digitale et atteindre leurs
                  objectifs de croissance.
                </p>
                <ul className="space-y-3 font-inter text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground"></span>
                    Consultation gratuite
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground"></span>
                    Solutions sur-mesure
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground"></span>
                    Accompagnement personnalisé
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground"></span>
                    NIF : 6018998636 – STAT : 47190 11 2024 0 11254
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground"></span>
                    RCS Antananarivo 2024 B 01230
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;