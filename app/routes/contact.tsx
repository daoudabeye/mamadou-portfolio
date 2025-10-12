import type { Route } from "./+types/contact";
import ContactSection from "../components/sections/ContactSection";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Contact - Collaborons ensemble" }];
}

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="h-16 lg:h-20" />
      <ContactSection />

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 gradient-text">Pourquoi travailler ensemble ?</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-xl font-bold mb-3">Expertise Technique</h3>
                <p className="text-slate-600">5+ ans d'expérience en architecture et développement d'applications modernes.</p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200">
                <div className="text-4xl mb-4">⚡</div>
                <h3 className="text-xl font-bold mb-3">Livraison Rapide</h3>
                <p className="text-slate-600">Approche agile et livraisons régulières avec retour rapide.</p>
              </div>
              <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-green-50 to-green-100 border border-green-200">
                <div className="text-4xl mb-4">🎯</div>
                <h3 className="text-xl font-bold mb-3">Orienté Résultats</h3>
                <p className="text-slate-600">Focalisé sur la valeur business et l'impact des solutions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto space-y-6">
            {[{
              q: "Quels types de projets acceptez-vous ?",
              a: "Architecture logicielle, développement web, DevOps et consulting technique; de la startup au grand groupe."
            },{
              q: "Quel est votre processus de travail ?",
              a: "Découverte et cadrage, proposition technique chiffrée, développement agile avec démonstrations régulières."
            },{
              q: "Proposez-vous de la maintenance ?",
              a: "Oui, contrats de maintenance et d'évolution: support, mises à jour, nouvelles fonctionnalités."
            },{
              q: "Travaillez-vous en remote ?",
              a: "Oui, travail à distance efficace avec possibilité de déplacements si nécessaire."
            }].map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100">
                <h3 className="text-lg font-bold mb-3">{faq.q}</h3>
                <p className="text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
