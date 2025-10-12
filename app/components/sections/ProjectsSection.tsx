import { Github, ExternalLink, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useProjects } from "../../hooks/useApi";

export default function ProjectsSection() {
  const { data: projectsData, loading: projectsLoading } = useProjects();
  const projects = (projectsData as any)?.data || [];

  const defaultProjects = [
    {
      name: "Portfolio Personnel",
      description:
        "Site web portfolio moderne avec React et FastAPI, incluant un blog et un système de contact.",
      language: "React",
      technologies: ["React", "FastAPI", "MongoDB", "Tailwind CSS", "Docker"],
      github: "https://github.com/daoudabeye/portfolio",
      demo: "https://portfolio.example.com",
    },
    {
      name: "E-commerce Platform",
      description:
        "Plateforme e-commerce complète avec gestion des commandes, paiements et inventaire.",
      language: "Vue.js",
      technologies: ["Vue.js", "Node.js", "PostgreSQL", "Stripe", "Redis"],
      github: "https://github.com/daoudabeye/ecommerce",
      demo: "https://ecommerce.example.com",
    },
    {
      name: "Task Management App",
      description:
        "Application de gestion de tâches collaborative avec notifications en temps réel.",
      language: "Next.js",
      technologies: ["Next.js", "TypeScript", "Prisma", "WebSocket", "AWS"],
      github: "https://github.com/daoudabeye/taskmanager",
      demo: null,
    },
  ];

  const projectsToDisplay = projects.length > 0 ? projects : defaultProjects;

  return (
    <section id="projects" className="py-24 bg-white reveal">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 gradient-text">Mes Projets</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
            <p className="text-xl text-slate-600 mt-6 max-w-3xl mx-auto">
              Découvrez une sélection de mes réalisations récentes, alliant innovation technique et design moderne
            </p>
          </div>

          {projectsLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin mr-2" size={24} />
              <span className="text-slate-600 font-medium">Chargement des projets...</span>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
              {projectsToDisplay.map((project: any, index: number) => (
                <Card
                  key={index}
                  className="group hover-lift glass border-0 relative overflow-hidden transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <CardHeader className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      <CardTitle className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors">
                        {project.name}
                      </CardTitle>
                      <Badge className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0 hover-glow">
                        {project.language}
                      </Badge>
                    </div>
                    <CardDescription className="text-slate-600 leading-relaxed">
                      {project.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {(project.technologies || []).map((tech: string, techIndex: number) => (
                        <Badge
                          key={techIndex}
                          className="text-xs hover-scale transition-all duration-300 badge-chip cursor-pointer"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(project.github, "_blank")}
                        className="flex-1 magnetic-button border-2 hover:border-blue-600 hover:text-blue-600 transition-all duration-300"
                      >
                        <Github size={16} className="mr-2" />
                        Code
                      </Button>
                      {project.demo && (
                        <Button
                          size="sm"
                          onClick={() => window.open(project.demo, "_blank")}
                          className="flex-1 magnetic-button bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 border-0 transition-all duration-300"
                        >
                          <ExternalLink size={16} className="mr-2" />
                          Demo
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center mt-16">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border border-blue-100">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">💡 Vous avez un projet en tête ?</h3>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                Chaque projet est une opportunité de créer quelque chose d'exceptionnel. Parlons de votre vision et voyons
                comment nous pouvons la concrétiser ensemble.
              </p>
              <Button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg"
              >
                Discutons de votre projet
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
