import type { Route } from "./+types/projects";
import ProjectsSection from "../components/sections/ProjectsSection";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Projets - Daouda Beye | Portfolio de réalisations" }];
}

export default function Projects() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="h-16 lg:h-20" />
      <ProjectsSection />
    </div>
  );
}
