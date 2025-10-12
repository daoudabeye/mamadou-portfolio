import type { Route } from "./+types/not-found";
import { Link } from "react-router";
import { Home, Search } from "lucide-react";
import { Button } from "../components/ui/button";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Page non trouvée" }];
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 flex items-center justify-center">
      <div className="text-center max-w-2xl mx-auto px-4 relative">
        <div className="relative mb-8">
          <div className="text-9xl font-bold text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text animate-pulse">404</div>
          <div className="absolute inset-0 text-9xl font-bold text-blue-100 animate-ping opacity-20">404</div>
        </div>
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Page non trouvée</h1>
        <p className="text-xl text-slate-600 mb-8">Oups ! La page que vous recherchez semble avoir disparu.</p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-full font-bold">
            <Link to="/"><Home className="mr-2" size={20} /> Retour à l'accueil</Link>
          </Button>
          <Button asChild variant="outline" className="border-2 border-slate-300 text-slate-700 px-8 py-3 rounded-full font-bold">
            <Link to="/projects"><Search className="mr-2" size={20} /> Voir mes projets</Link>
          </Button>
        </div>

        <div className="absolute top-1/4 left-1/4 w-16 h-16 bg-blue-200 rounded-full opacity-20 animate-float" />
        <div className="absolute top-3/4 right-1/4 w-12 h-12 bg-purple-200 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/6 w-8 h-8 bg-green-200 rounded-full opacity-20 animate-float" style={{ animationDelay: '4s' }} />
      </div>
    </div>
  );
}
