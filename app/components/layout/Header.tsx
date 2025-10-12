import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Home, User, Code, Briefcase, BookOpen, MessageCircle } from "lucide-react";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const menuItems = [
    { path: "/", label: "Accueil", icon: Home, description: "Page d'accueil" },
    { path: "/about", label: "À propos", icon: User, description: "Mon parcours" },
    { path: "/portfolio", label: "Portfolio", icon: Briefcase, description: "Mes réalisations" },
    { path: "/services", label: "Services", icon: Code, description: "Solutions digitales" },
    { path: "/projects", label: "Projets", icon: BookOpen, description: "Projets" },
    { path: "/blog", label: "Blog", icon: BookOpen, description: "Articles & insights" },
    { path: "/contact", label: "Contact", icon: MessageCircle, description: "Parlons ensemble" },
  ];

  const isActive = (path: string) => {
    if (path === "/" && location.pathname === "/") return true;
    if (path !== "/" && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200" : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="text-2xl lg:text-3xl font-bold gradient-text hover:scale-105 transition-transform duration-300">
              Daouda Beye
            </Link>

            <nav className="hidden lg:flex items-center space-x-4">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 nav-pill group ${
                      isActive(item.path) ? "nav-pill nav-pill--active" : ""
                    }`}
                  >
                    <Icon size={18} className="group-hover:scale-110 transition-transform" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:block">
              <Button asChild className="btn-cta btn-lighting px-6 py-2">
                <Link to="/contact">
                  <MessageCircle className="mr-2" size={18} />
                  Collaborons
                </Link>
              </Button>
            </div>

            <Button variant="ghost" size="sm" className="lg:hidden p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </Button>
          </div>
        </div>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)} />
          <div className="absolute top-16 left-0 right-0 bg-white border-b border-slate-200 shadow-xl">
            <nav className="container mx-auto px-4 py-6">
              <div className="space-y-4">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMenuOpen(false)}
                      className={`flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 ${
                        isActive(item.path)
                          ? "bg-blue-100 text-blue-600 border border-blue-200"
                          : "text-slate-600 hover:text-blue-600 hover:bg-blue-50"
                      }`}
                    >
                      <div className={`p-2 rounded-lg ${isActive(item.path) ? "bg-blue-200" : "bg-slate-100"}`}>
                        <Icon size={20} />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold">{item.label}</div>
                        <div className="text-sm text-slate-500">{item.description}</div>
                      </div>
                      {isActive(item.path) && (
                        <Badge variant="secondary" className="bg-blue-100 text-blue-600">
                          Actuel
                        </Badge>
                      )}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-200">
                <Button asChild className="w-full btn-cta btn-lighting text-white py-3 rounded-xl">
                  <Link to="/contact">
                    <MessageCircle className="mr-2" size={18} />
                    Démarrons un projet ensemble
                  </Link>
                </Button>
              </div>
            </nav>
          </div>
        </div>
      )}

      <div className="h-16 lg:h-20" />
    </>
  );
}
