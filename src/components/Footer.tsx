import { Mail, Phone, Linkedin, Twitter, Facebook } from "lucide-react";

const Footer = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = {
    services: [
      { label: "Solutions d'IA", onClick: () => scrollToSection("services") },
      { label: "Plateformes digitales", onClick: () => scrollToSection("services") },
      { label: "Marketing digital", onClick: () => scrollToSection("services") },
      { label: "Automatisation", onClick: () => scrollToSection("services") },
    ],
    company: [
      { label: "À propos", onClick: () => scrollToSection("about") },
      { label: "Nos valeurs", onClick: () => scrollToSection("values") },
      { label: "Contact", onClick: () => scrollToSection("contact") },
    ],
  };

  const socialLinks = [
    { icon: <Linkedin size={20} />, href: "#", label: "LinkedIn" },
    { icon: <Twitter size={20} />, href: "#", label: "Twitter" },
    { icon: <Facebook size={20} />, href: "#", label: "Facebook" },
  ];

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-playfair font-bold mb-4">iloCap</h3>
            <p className="font-inter text-primary-foreground/80 mb-6 leading-relaxed">
              Le Digital avec du Sens. Nous accompagnons votre transformation
              digitale avec pertinence et excellence.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-playfair font-semibold mb-4">
              Services
            </h4>
            <ul className="space-y-3 font-inter text-sm">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={link.onClick}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Entreprise */}
          <div>
            <h4 className="text-lg font-playfair font-semibold mb-4">
              Entreprise
            </h4>
            <ul className="space-y-3 font-inter text-sm">
              {footerLinks.company.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={link.onClick}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-playfair font-semibold mb-4">
              Contact
            </h4>
            <ul className="space-y-3 font-inter text-sm">
              <li>
                <a
                  href="mailto:contact@ilocap.com"
                  className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  <Mail size={16} />
                  contact@ilocap.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+33123456789"
                  className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                >
                  <Phone size={16} />
                  +33 1 23 45 67 89
                </a>
              </li>
              <li className="text-primary-foreground/80 pt-2">
                Paris, France
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="font-inter text-sm text-primary-foreground/80">
              © {currentYear} iloCap. Tous droits réservés.
            </p>
            <div className="flex gap-6 font-inter text-sm">
              <button className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Mentions légales
              </button>
              <button className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                Politique de confidentialité
              </button>
              <button className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                CGV
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
