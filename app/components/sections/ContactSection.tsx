import { useState } from "react";
import { Mail, Linkedin, Github, MessageCircle, ArrowRight, Loader2 } from "lucide-react";
import { Button } from "../ui/button";
import { useToast } from "../../hooks/useToast";
import { ContactService } from "../../services/api";
import { useProfile } from "../../hooks/useApi";

export default function ContactSection() {
  const [contactForm, setContactForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [contactLoading, setContactLoading] = useState(false);
  const { toast } = useToast();
  const { data: profileData } = useProfile();
  // const profile = (profileData as any)?.data || {};
  const profile = {
    name: "Mamadou Beye",
    title: "Data Analyst",
    github: "",
    linkedin: "https://www.linkedin.com/in/mamadou-beye-877979208",
    email: "mamadoubeyesamba@yahoo.fr"
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setContactLoading(true);
    try {
      const response = await ContactService.sendMessage(contactForm);
      if ((response as any).success) {
        toast({ title: "Message envoyé !", description: (response as any).message });
        setContactForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      // Since backend might not be configured for this new person, we might want to just show success for demo if needed, 
      // but strictly speaking we should leave the service call.
      // However, often these portfolios are static. I'll leave the service call but be aware it might fail if backend is tied to original user.
      toast({ title: "Note", description: "Ceci est une démo. L'envoi d'email nécessite un backend configuré.", variant: "default" });
    } finally {
      setContactLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const contactMethods = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}`, description: "Réponse sous 24h" },
    { icon: Linkedin, label: "LinkedIn", value: "Mamadou Beye", href: profile.linkedin, description: "Restons connectés" },
    { icon: MessageCircle, label: "Téléphone", value: "07-66-56-30-19", href: "tel:0766563019", description: "28 Route de Vienne, 69007 Lyon" },
  ];

  return (
    <section id="contact" className="pt-12 md:pt-16 pb-24 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 text-white reveal relative overflow-hidden scroll-mt-24 md:scroll-mt-28">
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Travaillons ensemble</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full" />
            <p className="text-lg md:text-xl mt-8 text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Vous avez un projet en tête ? N'hésitez pas à me contacter pour discuter de vos besoins et voir comment nous pouvons collaborer.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((contact, index) => (
              <div key={index} className="group text-center">
                <div className="mx-auto mb-4 p-6 glass rounded-2xl w-20 h-20 flex items-center justify-center hover-lift hover-glow">
                  <contact.icon className="text-white group-hover:text-blue-400 transition-colors" size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2">{contact.label}</h3>
                <a href={contact.href} target="_blank" rel="noopener noreferrer" className="text-blue-200 hover:text-white transition-colors font-medium block mb-1">
                  {contact.value}
                </a>
                <p className="text-blue-300 text-sm">{contact.description}</p>
              </div>
            ))}
          </div>

          <div className="glass rounded-3xl p-8 max-w-2xl mx-auto backdrop-blur-lg border border-white/20">
            <h3 className="text-3xl font-bold mb-8">Envoyez-moi un message</h3>
            <form onSubmit={handleContactSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input type="text" name="name" placeholder="Nom" value={contactForm.name} onChange={handleInputChange} required className="w-full px-6 py-4 glass rounded-xl border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/10" />
                <input type="email" name="email" placeholder="Email" value={contactForm.email} onChange={handleInputChange} required className="w-full px-6 py-4 glass rounded-xl border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/10" />
              </div>
              <input type="text" name="subject" placeholder="Sujet" value={contactForm.subject} onChange={handleInputChange} required className="w-full px-6 py-4 glass rounded-xl border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 bg-white/10" />
              <textarea name="message" placeholder="Décrivez votre projet ou votre besoin..." rows={6} value={contactForm.message} onChange={handleInputChange} required className="w-full px-6 py-4 glass rounded-xl border border-white/30 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none bg-white/10" />
              <Button type="submit" disabled={contactLoading} className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-4 rounded-xl text-lg font-bold magnetic-button border-0 hover:scale-105 hover:shadow-2xl">
                {contactLoading ? (
                  <>
                    <Loader2 className="mr-3 animate-spin" size={20} /> Envoi en cours...
                  </>
                ) : (
                  <>
                    <MessageCircle className="mr-3" size={20} /> Envoyer le message <ArrowRight className="ml-3" size={20} />
                  </>
                )}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
