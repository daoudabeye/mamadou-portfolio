import { Link } from "react-router";
import { Calendar, ArrowRight, Loader2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { useBlogPosts } from "../../hooks/useApi";

export default function BlogSection() {
  const { data: blogData, loading: blogLoading } = useBlogPosts(1, 6);
  const blogPosts = (blogData as any)?.data || [];

  const defaultBlogPosts = [
    {
      id: 1,
      title: "Les meilleures pratiques en architecture logicielle moderne",
      excerpt:
        "Découvrez les principes fondamentaux pour concevoir des applications robustes et évolutives.",
      date: "15 Jan 2024",
      tags: ["Architecture", "Best Practices", "Software Design"],
    },
    {
      id: 2,
      title: "DevOps et CI/CD : Automatiser pour mieux déployer",
      excerpt:
        "Comment mettre en place une pipeline de déploiement efficace avec Docker et Kubernetes.",
      date: "08 Jan 2024",
      tags: ["DevOps", "CI/CD", "Docker", "Kubernetes"],
    },
    {
      id: 3,
      title: "React 19 : Les nouvelles fonctionnalités à connaître",
      excerpt:
        "Un tour d'horizon des nouveautés de React 19 et leur impact sur le développement frontend.",
      date: "02 Jan 2024",
      tags: ["React", "Frontend", "JavaScript"],
    },
  ];

  const postsToDisplay = blogPosts.length > 0 ? blogPosts : defaultBlogPosts;

  return (
    <section id="blog" className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 reveal">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 gradient-text">Mon Blog</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
            <p className="text-xl text-slate-600 mt-6 max-w-3xl mx-auto">
              Partage d'expériences, tutoriels techniques et réflexions sur l'évolution du développement logiciel
            </p>
          </div>

          {blogLoading ? (
            <div className="flex justify-center items-center py-20">
              <Loader2 className="animate-spin mr-2" size={24} />
              <span className="text-slate-600 font-medium">Chargement des articles...</span>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
              {postsToDisplay.map((post: any, index: number) => (
                <Card
                  key={index}
                  className="group hover-lift glass border-0 relative overflow-hidden transition-all duration-300 hover:shadow-2xl"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  <CardHeader className="relative z-10">
                    <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                      <Calendar size={16} />
                      <span>{post.date}</span>
                    </div>
                    <CardTitle className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors leading-snug mb-3">
                      {post.title}
                    </CardTitle>
                    <CardDescription className="text-slate-600 leading-relaxed">
                      {post.excerpt}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="relative z-10">
                    <div className="flex flex-wrap gap-2 mb-6">
                      {(post.tags || []).map((tag: string, tagIndex: number) => (
                        <Badge
                          key={tagIndex}
                          className="text-xs bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 border-0 hover-glow hover:scale-105 transition-all duration-300 cursor-pointer"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Link to={`/blog/${post.id}`}>
                      <Button
                        variant="ghost"
                        className="w-full magnetic-button hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 font-semibold transition-all duration-300 group"
                      >
                        Lire l'article
                        <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <Link to="/blog">
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-full font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg">
                Voir tous les articles
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>

          <div className="mt-16">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-white/20 shadow-lg text-center">
              <h3 className="text-2xl font-bold text-slate-800 mb-4">📧 Restez informé</h3>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                Recevez les derniers articles et tutoriels directement dans votre boîte mail. Pas de spam, juste du contenu de qualité !
              </p>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Votre adresse email"
                  className="flex-1 px-4 py-3 rounded-full border border-slate-200 focus:border-blue-500 focus:outline-none transition-colors"
                />
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300">
                  S'abonner
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
