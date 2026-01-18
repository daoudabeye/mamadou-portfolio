import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ArrowRight, Download, Play, MessageCircle, Sparkles, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { useProfile } from "../../hooks/useApi";

export default function HeroSection({ scrollToSection }: { scrollToSection: (id: string) => void }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isLoaded, setIsLoaded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  // const { data: profileData } = useProfile();
  // const profile = (profileData as any)?.data || {};
  const profile = {
    name: "Mamadou Beye",
    title: "Data Analyst",
    github: "",
    linkedin: "https://www.linkedin.com/in/mamadou-beye-877979208",
    email: "mamadoubeyesamba@yahoo.fr"
  };

  useEffect(() => {
    setIsLoaded(true);
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMQ = () => setReducedMotion(mq.matches);
    handleMQ();
    mq.addEventListener?.("change", handleMQ);

    const handleMouseMove = (e: MouseEvent) => {
      if (!reducedMotion) setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      mq.removeEventListener?.("change", handleMQ);
    };
  }, [reducedMotion]);

  const socialLinks = [
    { href: profile.github || "https://github.com/daoudabeye", icon: Github, label: "GitHub" },
    { href: profile.linkedin || "https://www.linkedin.com/in/daouda-beye-4035a760/", icon: Linkedin, label: "LinkedIn" },
    { href: `mailto:${profile.email || "dev@ikawaari.com"}`, icon: Mail, label: "Email" },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-30 transition-transform duration-1000"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1524169220946-12efd782aab4')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            transform: reducedMotion ? undefined : `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-900/20 to-cyan-900/30" />
        <div className="pointer-events-none absolute inset-0 opacity-40 mix-blend-soft-light">
          <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-gradient-to-tr from-blue-500/40 to-cyan-400/40 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-tr from-purple-500/40 to-pink-400/40 blur-3xl" />
        </div>
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto px-4">
        <div className={`mb-8 ${isLoaded && !reducedMotion ? "animate-scaleIn" : "opacity-100"}`}>
          <div className="relative inline-block">
            <div className="w-40 h-40 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-500 via-purple-600 to-cyan-500 p-1 hover-glow">
              <div className="w-full h-full rounded-full bg-white flex items-center justify-center hover-rotate">
                <span className="text-5xl font-bold gradient-text">{profile.name ? String(profile.name).split(" ").map((n: string) => n[0]).join("") : "DB"}</span>
              </div>
            </div>
            <div className={`absolute -top-2 -right-2 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center ${reducedMotion ? "" : "animate-gentleFloat"}`}>
              <Sparkles className="text-white" size={20} />
            </div>
          </div>
        </div>

        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-6 ${isLoaded && !reducedMotion ? "animate-fadeInUp" : "opacity-100"}`}>
          <span className="gradient-text">{profile.name || "Daouda Beye"}</span>
        </h1>

        <div className={`mb-8 ${isLoaded && !reducedMotion ? "animate-fadeInUp delay-200" : "opacity-100"}`}>
          <p className="text-lg md:text-2xl lg:text-3xl text-slate-600 font-medium typing-text">
            {profile.title || "Architecte logiciel | Ingénieur DevOps | Expert fintech"}
          </p>
        </div>

        <div className={`flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center mb-12 ${isLoaded && !reducedMotion ? "animate-fadeInUp delay-400" : "opacity-100"}`}>
          <Button onClick={() => scrollToSection("projects")} className="magnetic-button bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full text-base md:text-lg font-bold shadow-2xl border-0 hover-lift">
            <Play className="mr-3" size={20} />
            Découvrir mes projets
            <ArrowRight className="ml-3" size={20} />
          </Button>
          <Button onClick={() => scrollToSection("contact")} className="magnetic-button glass border-2 text-slate-700 hover:text-white px-8 md:px-10 py-3.5 md:py-4 rounded-full text-base md:text-lg font-bold hover-lift">
            <MessageCircle className="mr-3" size={20} />
            Collaborons ensemble
          </Button>
          <Button variant="outline" className="magnetic-button border-2 border-slate-300 text-slate-700 hover:border-blue-600 hover:text-blue-600 px-8 md:px-10 py-3.5 md:py-4 rounded-full text-base md:text-lg font-bold hover-lift">
            <Download className="mr-3" size={20} />
            Télécharger CV
          </Button>
        </div>

        <div className={`flex justify-center space-x-6 md:space-x-8 ${isLoaded && !reducedMotion ? "animate-fadeInUp delay-600" : "opacity-100"}`}>
          {socialLinks.map((social, idx) => (
            <a key={idx} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="group relative p-3 md:p-4 rounded-full glass hover-glow hover-lift transition-all">
              <social.icon size={28} className="text-slate-700 group-hover:text-blue-600 transition-colors" />
              <span className="absolute -bottom-12 left-1/2 -translate-x-1/2 bg-slate-800 text-white px-3 py-1 rounded text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                {social.label}
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
