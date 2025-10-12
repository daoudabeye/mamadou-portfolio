import { Link } from "react-router";
import { Github, Linkedin, Mail, Heart, ArrowUp } from "lucide-react";
import { Button } from "../ui/button";
import { Separator } from "../ui/separator";
import { useProfile } from "../../hooks/useApi";

export default function Footer() {
  const { data: profileData } = useProfile();
  const profile = profileData?.data || {};

  const socialLinks = [
    { href: profile.github || "https://github.com/daoudabeye", icon: Github, label: "GitHub", color: "hover:text-gray-800" },
    { href: profile.linkedin || "https://www.linkedin.com/in/daouda-beye-4035a760/", icon: Linkedin, label: "LinkedIn", color: "hover:text-blue-600" },
    { href: `mailto:${profile.email || "dev@ikawaari.com"}`, icon: Mail, label: "Email", color: "hover:text-red-500" },
  ];

  const navigationLinks = [
    { to: "/", label: "Accueil" },
    { to: "/about", label: "À propos" },
    { to: "/projects", label: "Projets" },
    { to: "/blog", label: "Blog" },
    { to: "/contact", label: "Contact" },
  ];

  const services = ["Architecture logicielle", "Développement web", "DevOps & Cloud", "Consulting fintech"];

  return (
    <footer className="bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600" />
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          }}
        />
      </div>

      <div className="relative z-10">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-8 mb-12">
              <div className="col-span-2">
                <div className="text-4xl font-bold mb-4 gradient-text">{profile.name || "Daouda Beye"}</div>
                <p className="text-slate-400 mb-6 text-lg leading-relaxed">
                  Architecte logiciel passionné par l'innovation et l'excellence technique. Je transforme les idées en solutions
                  numériques performantes.
                </p>
                <div className="flex space-x-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group p-3 rounded-full bg-slate-800 hover:bg-slate-700 transition-all duration-300 hover:scale-110 hover:shadow-lg ${social.color}`}
                      aria-label={social.label}
                    >
                      <social.icon size={24} className="transition-colors duration-300" />
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-xl font-bold mb-6 text-white">Navigation</h4>
                <ul className="space-y-3">
                  {navigationLinks.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to} className="text-slate-400 hover:text-white transition-colors duration-300 font-medium">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xl font-bold mb-6 text-white">Services</h4>
                <ul className="space-y-3">
                  {services.map((service, i) => (
                    <li key={i} className="text-slate-400 font-medium">
                      {service}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <Separator className="my-8 bg-slate-800" />

            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-slate-400 text-center md:text-left">
                <p className="flex items-center justify-center md:justify-start space-x-2">
                  <span>&copy; 2025 {profile.name || "Daouda Beye"}. Tous droits réservés.</span>
                </p>
                <p className="flex items-center justify-center md:justify-start space-x-2 mt-1">
                  <span>Conçu avec</span>
                  <Heart className="w-4 h-4 text-red-500" />
                  <span>et React</span>
                </p>
              </div>

              <Button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                variant="outline"
                size="sm"
                className="bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                <ArrowUp className="w-4 h-4 mr-2" />
                Retour en haut
              </Button>
            </div>
          </div>
        </div>

        <div className="bg-slate-950 py-4">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto text-center">
              <p className="text-slate-500 text-sm">Développé avec les dernières technologies • React • Cloudflare</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
