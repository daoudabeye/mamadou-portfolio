import { Code, Server, Database, Cloud, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { useSkills } from "../../hooks/useApi";

export default function SkillsSection() {
  // const { data: skillsData, loading: skillsLoading } = useSkills();
  // const skills = (skillsData as any)?.data || [];
  const skills: any[] = []; // Disable API skills

  const defaultSkills = [
    { name: "Data Science", icon: "Code", color: "from-blue-500 to-blue-600", skills: ["Python", "Pandas", "Matplotlib", "Plotly", "Machine Learning"] },
    { name: "Business Intelligence", icon: "ChartBar", color: "from-purple-500 to-purple-600", skills: ["Power BI", "SQL", "SAS VIYA", "Modélisation", "DAX"] },
    { name: "Data Management", icon: "Database", color: "from-green-500 to-green-600", skills: ["SQL Queries", "ETL", "Web Scraping", "API", "Nettoyage de données"] },
    { name: "Gestion de Projet", icon: "Briefcase", color: "from-orange-500 to-orange-600", skills: ["Gestion des risques", "Planification", "Budget", "Agile", "Relation Client"] },
    { name: "Centres d'intérêts & Certif", icon: "Crown", color: "from-yellow-500 to-red-500", skills: ["Formation Data en ligne", "Certification POWER BI", "Certification SAS VIYA", "Outils bureautiques"] },
  ];

  const skillsToDisplay = defaultSkills;

  const iconMap: Record<string, any> = { Code, Server, Database, Cloud }; // Note: might need to add ChartBar/Briefcase to imports if I want new icons, otherwise map to existing.
  // Existing imports: Code, Server, Database, Cloud.
  // I will map Business Intelligence to "Cloud" (or add import if I can, but I see `import { Code, Server, Database, Cloud, Loader2 } from "lucide-react";`)
  // Let's stick to existing icons or just reuse them.
  // Data Science -> Code
  // BI -> Server (or Cloud)
  // Data Management -> Database
  // Project -> Cloud


  return (
    <section id="skills" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 reveal">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 gradient-text">Mes Compétences</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
            <p className="text-xl text-slate-600 mt-6 max-w-3xl mx-auto">
              Une expertise technique diversifiée pour créer des solutions complètes et performantes
            </p>
          </div>

          {/* API Loading removed since data is static */}
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
            {skillsToDisplay.map((category: any, index: number) => {
              const IconComponent = iconMap[category.icon] || Code;
              return (
                <Card
                  key={index}
                  className="group hover-lift glass border-0 relative overflow-hidden transition-all duration-300 hover:shadow-2xl"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                  />

                  <CardHeader className="text-center relative z-10">
                    <div
                      className={`mx-auto mb-4 p-4 bg-gradient-to-br ${category.color} rounded-2xl w-16 h-16 flex items-center justify-center hover-scale animate-pulse group-hover:animate-none transition-all duration-300`}
                    >
                      <IconComponent className="text-white" size={32} />
                    </div>
                    <CardTitle className="text-xl font-bold gradient-text group-hover:scale-105 transition-transform duration-300">
                      {category.name}
                    </CardTitle>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-2">
                      {(category.skills || []).map((skill: string, skillIndex: number) => (
                        <Badge
                          key={skillIndex}
                          className="hover-scale transition-all duration-300 bg-white text-slate-700 border border-slate-200/80 hover:border-blue-300 hover:text-blue-700 shadow-sm cursor-pointer"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-slate-200/50">
                      <div className="flex items-center justify-between text-sm text-slate-500">
                        <span>Niveau d'expertise</span>
                        <span className="font-semibold text-slate-700">Expert</span>
                      </div>
                      <div className="mt-2 w-full bg-slate-200 rounded-full h-2">
                        <div
                          className={`h-2 bg-gradient-to-r ${category.color} rounded-full transition-all duration-1000 group-hover:w-full`}
                          style={{ width: "85%" }}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">🚀 Toujours en apprentissage</h3>
              <p className="text-slate-600 leading-relaxed max-w-3xl mx-auto">
                La technologie évolue rapidement, et je m'assure de rester à la pointe des dernières innovations. Je consacre
                régulièrement du temps à l'apprentissage de nouvelles technologies et à l'amélioration de mes compétences existantes.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {["AI/ML", "Blockchain", "WebAssembly", "GraphQL", "Microservices"].map((tech, index) => (
                  <Badge
                    key={index}
                    className="bg-gradient-to-r from-slate-600 to-slate-700 text-white hover:from-slate-700 hover:to-slate-800 transition-all duration-300 hover:scale-105"
                  >
                    🔥 {tech}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
