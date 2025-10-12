import type { Route } from "./+types/services";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Code, Smartphone, Globe, Database, Zap, Shield, ArrowRight, CheckCircle, Star, Users, Clock, Award } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Services - Développement Web & Mobile" }];
}

export default function Services() {
  const services = [
    { id: 1, title: "Développement Web Full-Stack", description: "Création d'applications web complètes", icon: Code, features: ["React/Next.js", "Node.js/FastAPI", "Base de données", "API REST"], price: "À partir de 2000€", duration: "4-8 semaines", popular: true },
    { id: 2, title: "Applications Mobile", description: "Développement mobile", icon: Smartphone, features: ["React Native", "Flutter", "iOS/Android", "Store Deploy"], price: "À partir de 3000€", duration: "6-10 semaines" },
    { id: 3, title: "Sites Web Vitrine", description: "Sites modernes et responsives", icon: Globe, features: ["Design responsive", "SEO", "Performance", "CMS"], price: "À partir de 800€", duration: "2-4 semaines" },
    { id: 4, title: "Solutions Backend", description: "APIs robustes et scalables", icon: Database, features: ["REST/GraphQL", "Microservices", "Cloud", "Monitoring"], price: "À partir de 1500€", duration: "3-6 semaines" },
    { id: 5, title: "Optimisation Performance", description: "Performance & UX", icon: Zap, features: ["Audit", "Optimisation", "SEO technique", "Monitoring"], price: "À partir de 500€", duration: "1-2 semaines" },
    { id: 6, title: "Sécurité & Maintenance", description: "Sécurisation et maintenance", icon: Shield, features: ["Audit sécurité", "Mises à jour", "Monitoring", "Support"], price: "À partir de 300€/mois", duration: "Continu" },
  ];

  const processSteps = [
    { step: 1, title: "Consultation", description: "Analyse de vos besoins" },
    { step: 2, title: "Proposition", description: "Devis & planning" },
    { step: 3, title: "Développement", description: "Itératif avec feedback" },
    { step: 4, title: "Livraison", description: "Tests, déploiement, formation" },
  ];

  const testimonials = [
    { name: "Marie Dubois", company: "StartupTech", text: "Excellent travail sur notre application web.", rating: 5 },
    { name: "Jean Martin", company: "E-commerce Plus", text: "Site e-commerce performant et moderne.", rating: 5 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="h-16 lg:h-20" />

      <section className="pt-8 pb-16">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <Badge className="mb-6 bg-blue-100 text-blue-600"><Star className="w-4 h-4 mr-2" /> Services Professionnels</Badge>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 gradient-text">Solutions Digitales <span className="block text-slate-800">Sur Mesure</span></h1>
          <p className="text-xl text-slate-600 mb-8">Transformez vos idées en solutions performantes avec des technologies modernes.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full"><Users className="mr-2" size={20} /> Consultation Gratuite <ArrowRight className="ml-2" size={20} /></Button>
            <Button variant="outline" size="lg" className="border-2 border-slate-300 rounded-full"><Award className="mr-2" size={20} /> Voir Portfolio</Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={service.id} className={`relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 ${index % 2 === 0 ? 'delay-100' : 'delay-200'}`}>
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-1"><Star className="w-4 h-4 mr-1" /> Populaire</Badge>
                  </div>
                )}
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mx-auto mb-4"><service.icon className="text-white" size={32} /></div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-slate-600">{service.description}</p>
                </div>
                <div className="space-y-3 mb-6">
                  {service.features.map((f, i) => (
                    <div key={i} className="flex items-center"><CheckCircle className="text-green-500 mr-3" size={16} /><span className="text-sm text-slate-600">{f}</span></div>
                  ))}
                </div>
                <div className="border-t pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <div className="text-2xl font-bold text-blue-600">{service.price}</div>
                      <div className="text-sm text-slate-500 flex items-center"><Clock className="w-4 h-4 mr-1" />{service.duration}</div>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full">Demander un devis <ArrowRight className="ml-2" size={16} /></Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            {processSteps.map((step, index) => (
              <div key={step.step}>
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">{step.step}</div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((t, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="flex mb-4">{Array.from({ length: t.rating }).map((_, i) => (<Star key={i} className="text-yellow-400 fill-current" size={20} />))}</div>
                <p className="text-slate-600 mb-6 italic">"{t.text}"</p>
                <div>
                  <div className="font-bold">{t.name}</div>
                  <div className="text-sm text-slate-500">{t.company}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <h2 className="text-4xl font-bold mb-6">Prêt à démarrer votre projet ?</h2>
          <p className="text-xl text-blue-100 mb-8">Discutons de vos besoins et créons ensemble quelque chose d'exceptionnel</p>
          <Button size="lg" className="bg-white text-blue-600 px-8 py-3 rounded-full"> <Users className="mr-2" size={20} /> Consultation Gratuite <ArrowRight className="ml-2" size={20} /> </Button>
        </div>
      </section>
    </div>
  );
}
