import { Loader2, Zap, Code } from "lucide-react";
import { useProfile } from "../../hooks/useApi";

export default function AboutSection() {
  // const { data: profileData } = useProfile();
  // const profile = (profileData as any)?.data || {};
  const profile = {
    name: "Mamadou Beye",
    bio: "Data analyst passionné, je transforme vos données en insights puissants pour guider vos décisions stratégiques. Fort de l'expertise acquise lors de ma formation intensive et de mes expériences professionnelles en gestion de projet, je suis capable d'intervenir sur l'ensemble du cycle de vie de la donnée, de la collecte à la modélisation prédictive.",
    experience_years: 5,
    projects_count: 10,
    technologies_count: 8,
    countries_count: 2
  };

  const reducedMotion = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const stats = [
    { number: `${profile.experience_years}+`, label: "Années d'expérience", color: "from-blue-500 to-blue-600" },
    { number: `${profile.projects_count}+`, label: "Projets Data", color: "from-purple-500 to-purple-600" },
    { number: `${profile.technologies_count}+`, label: "Technologies", color: "from-green-500 to-green-600" },
    { number: `${profile.countries_count}`, label: "Expériences Pro", color: "from-orange-500 to-orange-600" },
  ];

  return (
    <section id="about" className="pt-12 md:pt-16 pb-24 bg-white reveal scroll-mt-24 md:scroll-mt-28">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-5 gradient-text">À propos de moi</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
            <p className="mt-5 text-slate-600 max-w-3xl mx-auto text-lg">
              De la gestion de projet à l'analyse de données : une approche orientée résultats.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <p className="text-xl text-slate-700 leading-relaxed font-medium">
                {profile.bio}
              </p>

              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className={`text-center p-6 rounded-2xl bg-gradient-to-br ${stat.color} text-white hover-lift hover-glow`}>
                    <div className="text-3xl font-bold mb-2">{stat.number}</div>
                    <div className="text-sm font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="text-lg font-bold text-slate-800 mb-3">🎯 Ma mission</h3>
                <p className="text-slate-600 leading-relaxed">
                  Transformer les défis techniques en opportunités d'innovation, en créant des solutions performantes, sécurisées et centrées utilisateur.
                </p>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="relative">
                <div className={`w-80 md:w-96 h-80 md:h-96 bg-gradient-to-br from-blue-500 via-purple-600 to-cyan-500 rounded-full p-2 hover-glow ${reducedMotion ? "" : "animate-pulse"}`}>
                  <div className="w-full h-full rounded-full bg-white flex items-center justify-center hover-rotate duration-500">
                    <div className="text-8xl font-bold gradient-text">{profile.name ? String(profile.name).split(" ").map((n: string) => n[0]).join("") : "DB"}</div>
                  </div>
                </div>
                <div className={`absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center ${reducedMotion ? "" : "animate-gentleFloat"}`}>
                  <Zap className="text-white" size={32} />
                </div>
                <div className={`absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-green-400 to-cyan-500 rounded-full flex items-center justify-center ${reducedMotion ? "" : "animate-float"}`}>
                  <Code className="text-white" size={24} />
                </div>
                <div className={`absolute inset-0 ${reducedMotion ? "" : "animate-spin-slow"}`}>
                  <div className="absolute top-1/4 right-0 w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
                  <div className="absolute bottom-1/4 left-0 w-2 h-2 bg-purple-400 rounded-full animate-pulse" />
                  <div className="absolute top-0 left-1/3 w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
