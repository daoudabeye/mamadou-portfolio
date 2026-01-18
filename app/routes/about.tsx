import type { Route } from "./+types/about";
import AboutSection from "../components/sections/AboutSection";
import SkillsSection from "../components/sections/SkillsSection";

export function meta({ }: Route.MetaArgs) {
  return [{ title: "À propos - Mamadou Beye | Data Analyst" }];
}

export default function About() {
  const timeline = [
    { year: "2025", title: "Data Analyst", company: "Wild Code School", description: "Formation intensive Data Analyst (Bac+3/4). Python, SQL, Power BI, Machine Learning." },
    { year: "2021-2026", title: "Chargé de projets", company: "VDM_LYON", description: "Gestion des risques, gestion budgétaire et financière, suivi et évaluation de projets, gestion des calendriers." },
    { year: "2021", title: "Master 2 Gestion des entreprises", company: "Université de Toulon", description: "Diplôme obtenu." },
    { year: "2020", title: "Master 2 Gestion de projets", company: "Université de Grenoble", description: "Diplôme obtenu." },
    { year: "2015-2017", title: "Conseiller commercial", company: "PCCI-DAKAR", description: "Gestion de la relation client, gestion de portefeuille, réclamations, fidélisation." },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="h-16 lg:h-20" />
      <AboutSection />
      <SkillsSection />

      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-bold mb-6 gradient-text">Mon Parcours</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
            </div>

            <div className="space-y-12 relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-purple-600" />
              {timeline.map((item, idx) => (
                <div key={idx} className="relative flex items-start space-x-6 pb-12">
                  <div className="flex-shrink-0 w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold z-10">
                    {item.year}
                  </div>
                  <div className="flex-grow bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
                    <h3 className="text-xl font-bold text-slate-800 mb-2">{item.title}</h3>
                    <p className="text-blue-600 font-semibold mb-3">{item.company}</p>
                    <p className="text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
