import type { Route } from "./+types/portfolio";
import { useState } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Github, ExternalLink, Play, Search, Code, Smartphone, Globe, Database, ArrowRight, Eye, Heart, Star, MessageCircle, Users, Calendar } from "lucide-react";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Portfolio - Mes Réalisations" }];
}

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const categories = [
    { id: "all", label: "Tous les projets", count: 12 },
    { id: "web", label: "Web Apps", count: 6 },
    { id: "mobile", label: "Mobile", count: 3 },
    { id: "api", label: "APIs", count: 2 },
    { id: "ecommerce", label: "E-commerce", count: 1 },
  ];

  const projects = [
    { id: 1, title: "E-commerce Platform", description: "Plateforme e-commerce complète avec gestion des commandes, paiements et analytics", longDescription: "Une solution e-commerce moderne...", image: "/api/placeholder/600/400", category: "ecommerce", technologies: ["React", "Node.js", "MongoDB", "Stripe", "Redis"], demoUrl: "https://demo-ecommerce.example.com", githubUrl: "https://github.com/username/ecommerce-platform", featured: true, status: "Terminé", client: "TechStore", duration: "3 mois", year: "2024", likes: 45, views: 1200 },
    { id: 2, title: "Task Management App", description: "Application de gestion de tâches collaborative avec temps réel", longDescription: "Application web moderne...", image: "/api/placeholder/600/400", category: "web", technologies: ["Next.js", "Socket.io", "PostgreSQL", "Prisma", "Tailwind"], demoUrl: "https://taskapp-demo.example.com", githubUrl: "https://github.com/username/task-manager", featured: true, status: "En cours", client: "StartupTech", duration: "2 mois", year: "2024", likes: 32, views: 890 },
    { id: 3, title: "Mobile Banking App", description: "Application bancaire mobile sécurisée avec biométrie", longDescription: "Application mobile native...", image: "/api/placeholder/600/400", category: "mobile", technologies: ["React Native", "TypeScript", "Firebase", "Biometrics"], demoUrl: null, githubUrl: null, featured: false, status: "Terminé", client: "FinanceBank", duration: "4 mois", year: "2023", likes: 67, views: 2100 },
  ];

  const filteredProjects = projects.filter((project) => {
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.technologies.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const featuredProjects = projects.filter((p) => p.featured);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "web":
        return Globe;
      case "mobile":
        return Smartphone;
      case "api":
        return Database;
      case "ecommerce":
        return Code;
      default:
        return Code;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Terminé":
        return "bg-green-100 text-green-600";
      case "En cours":
        return "bg-blue-100 text-blue-600";
      case "En pause":
        return "bg-yellow-100 text-yellow-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <section className="pt-24 pb-16">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-purple-100 text-purple-600">
            <Star className="w-4 h-4 mr-2" /> Portfolio 2024
          </Badge>
          <h1 className="text-4xl lg:text-6xl font-bold mb-6 gradient-text">Mes Réalisations <span className="block text-slate-800">& Projets</span></h1>
          <p className="text-xl text-slate-600 mb-8">Découvrez une sélection de mes projets récents</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full">
              <Eye className="mr-2" size={20} /> Voir tous les projets <ArrowRight className="ml-2" size={20} />
            </Button>
            <Button variant="outline" size="lg" className="border-2 border-slate-300 rounded-full">
              <MessageCircle className="mr-2" size={20} /> Discuter d'un projet
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => {
              const Icon = getCategoryIcon(project.category);
              return (
                <div key={project.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="relative">
                    <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                    <div className="absolute top-3 left-3">
                      <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 rounded-full p-2">
                      <Icon className="text-purple-600" size={16} />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold">{project.title}</h3>
                      <div className="text-sm text-slate-500">{project.year}</div>
                    </div>
                    <p className="text-slate-600 mb-4 text-sm">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} className="text-xs bg-slate-100 text-slate-700">
                          {tech}
                        </Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge className="text-xs bg-slate-100 text-slate-700">+{project.technologies.length - 3}</Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between mb-4 text-sm text-slate-500">
                      <div className="flex items-center space-x-3">
                        <span className="flex items-center"><Heart className="w-4 h-4 mr-1" />{project.likes}</span>
                        <span className="flex items-center"><Eye className="w-4 h-4 mr-1" />{project.views}</span>
                      </div>
                      <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" />{project.duration}</span>
                    </div>
                    <div className="flex gap-2">
                      {project.demoUrl && (
                        <Button size="sm" className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full">
                          <Play className="mr-1" size={14} /> Démo <ExternalLink className="ml-1" size={14} />
                        </Button>
                      )}
                      {project.githubUrl && (
                        <Button size="sm" variant="outline" className="flex-1 border-slate-300 rounded-full">
                          <Github className="mr-1" size={14} /> Code
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row gap-6 mb-12">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un projet, technologie..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-full border border-slate-300 focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => {
                const Icon = getCategoryIcon(category.id);
                return (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    onClick={() => setSelectedCategory(category.id)}
                    className={selectedCategory === category.id ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white" : "border-slate-300"}
                  >
                    <Icon className="mr-2" size={16} />
                    {category.label}
                    <Badge className="ml-2 bg-white/20 text-current">{category.count}</Badge>
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => {
              const Icon = getCategoryIcon(project.category);
              return (
                <div key={project.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="relative">
                    <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
                    <div className="absolute top-3 left-3">
                      <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
                    </div>
                    <div className="absolute top-3 right-3 bg-white/90 rounded-full p-2">
                      <Icon className="text-purple-600" size={16} />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold">{project.title}</h3>
                      <div className="text-sm text-slate-500">{project.year}</div>
                    </div>
                    <p className="text-slate-600 mb-4 text-sm">{project.description}</p>
                    <div className="flex flex-wrap gap-1 mb-4">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <Badge key={tech} className="text-xs bg-slate-100 text-slate-700">{tech}</Badge>
                      ))}
                      {project.technologies.length > 3 && (
                        <Badge className="text-xs bg-slate-100 text-slate-700">+{project.technologies.length - 3}</Badge>
                      )}
                    </div>
                    <div className="flex items-center justify-between mb-4 text-sm text-slate-500">
                      <div className="flex items-center space-x-3">
                        <span className="flex items-center"><Heart className="w-4 h-4 mr-1" />{project.likes}</span>
                        <span className="flex items-center"><Eye className="w-4 h-4 mr-1" />{project.views}</span>
                      </div>
                      <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" />{project.duration}</span>
                    </div>
                    <div className="flex gap-2">
                      {project.demoUrl && (
                        <Button size="sm" className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full">
                          <Play className="mr-1" size={14} /> Démo <ExternalLink className="ml-1" size={14} />
                        </Button>
                      )}
                      {project.githubUrl && (
                        <Button size="sm" variant="outline" className="flex-1 border-slate-300 rounded-full">
                          <Github className="mr-1" size={14} /> Code
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">Vous avez un projet en tête ?</h2>
          <p className="text-xl text-purple-100 mb-8">Transformons ensemble vos idées en solutions digitales innovantes</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-purple-600 px-8 py-3 rounded-full"> <MessageCircle className="mr-2" size={20} /> Discutons de votre projet <ArrowRight className="ml-2" size={20} /> </Button>
            <Button variant="outline" size="lg" className="border-2 border-white text-white px-8 py-3 rounded-full"> <Users className="mr-2" size={20} /> Voir mes services </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
