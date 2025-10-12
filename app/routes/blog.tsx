import type { Route } from "./+types/blog";
import { useState } from "react";
import { Link } from "react-router";
import { Calendar, ArrowRight, Loader2, Search, Tag } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { useBlogPosts } from "../hooks/useApi";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Blog - Daouda Beye | Articles et Tutoriels Tech" }];
}

export default function Blog() {
  const { data: blogData, loading: blogLoading } = useBlogPosts(1, 12);
  const blogPosts = (blogData as any)?.data || [];
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTag, setSelectedTag] = useState("");

  const defaultBlogPosts = [
    { id: 1, title: "Les meilleures pratiques en architecture logicielle moderne", excerpt: "Découvrez les principes fondamentaux...", content: "...", date: "15 Jan 2024", tags: ["Architecture", "Best Practices", "Software Design"], readTime: "8 min", featured: true },
    { id: 2, title: "DevOps et CI/CD : Automatiser pour mieux déployer", excerpt: "Comment mettre en place une pipeline...", content: "...", date: "08 Jan 2024", tags: ["DevOps", "CI/CD", "Docker", "Kubernetes"], readTime: "12 min", featured: true },
    { id: 3, title: "React 19 : Les nouvelles fonctionnalités à connaître", excerpt: "Un tour d'horizon des nouveautés...", content: "...", date: "02 Jan 2024", tags: ["React", "Frontend", "JavaScript"], readTime: "6 min", featured: false },
  ];

  const postsToDisplay = blogPosts.length > 0 ? blogPosts : defaultBlogPosts;
  const allTags: string[] = Array.from(
    new Set<string>((postsToDisplay as any[]).flatMap((p: any) => (p.tags as string[])))
  );
  const filteredPosts = postsToDisplay.filter((post: any) => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) || post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    return matchesSearch && matchesTag;
  });
  const featuredPosts = postsToDisplay.filter((p: any) => p.featured);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="h-16 lg:h-20" />

      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Mon Blog</h1>
            <p className="text-xl text-blue-100">Partage d'expériences, tutoriels techniques et réflexions sur l'évolution du développement logiciel.</p>
          </div>
        </div>
      </section>

      <section className="py-8 bg-white border-b border-slate-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
              <input
                type="text"
                placeholder="Rechercher un article..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-full focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant={selectedTag === "" ? "default" : "outline"} size="sm" onClick={() => setSelectedTag("")}
                className={selectedTag === "" ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0" : ""}>
                Tous
              </Button>
              {allTags.slice(0, 6).map((tag) => (
                <Button key={tag} variant={selectedTag === tag ? "default" : "outline"} size="sm" onClick={() => setSelectedTag(tag)}
                  className={selectedTag === tag ? "bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0" : ""}>
                  <Tag size={14} className="mr-1" /> {tag}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {featuredPosts.length > 0 && !searchTerm && !selectedTag && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4 gradient-text">Articles Phares</h2>
                <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
              </div>
              <div className="grid lg:grid-cols-2 gap-8">
                {featuredPosts.slice(0, 2).map((post: any, index: number) => (
                  <Card key={index} className="group hover-lift glass border-0 relative overflow-hidden transition-all duration-300 hover:shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <CardHeader className="relative z-10">
                      <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                        <Calendar size={16} /> <span>{post.date}</span> <span>•</span> <span>{post.readTime}</span>
                      </div>
                      <CardTitle className="text-2xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors leading-snug mb-3">
                        {post.title}
                      </CardTitle>
                      <CardDescription className="text-slate-600 leading-relaxed text-base">{post.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <div className="flex flex-wrap gap-2 mb-6">
                        {(post.tags || []).map((tag: string, i: number) => (
                          <Badge key={i} className="text-xs bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 border-0 hover-glow hover:scale-105" onClick={() => setSelectedTag(tag)}>
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Link to={`/blog/${post.id}`}>
                        <Button variant="ghost" className="w-full magnetic-button hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 font-semibold group">
                          Lire l'article
                          <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4 gradient-text">{searchTerm || selectedTag ? "Résultats de recherche" : "Tous les Articles"}</h2>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto rounded-full" />
              {(searchTerm || selectedTag) && (
                <p className="text-slate-600 mt-4">
                  {filteredPosts.length} article(s) trouvé(s)
                  {searchTerm && ` pour "${searchTerm}"`}
                  {selectedTag && ` dans la catégorie "${selectedTag}"`}
                </p>
              )}
            </div>

            {blogLoading ? (
              <div className="flex justify-center items-center py-20"><Loader2 className="animate-spin mr-2" size={24} /> <span className="text-slate-600 font-medium">Chargement des articles...</span></div>
            ) : (
              <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
                {filteredPosts.map((post: any, index: number) => (
                  <Card key={index} className="group hover-lift glass border-0 relative overflow-hidden transition-all duration-300 hover:shadow-2xl">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <CardHeader className="relative z-10">
                      <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                        <Calendar size={16} /> <span>{post.date}</span> <span>•</span> <span>{post.readTime}</span>
                      </div>
                      <CardTitle className="text-xl font-bold text-slate-800 group-hover:text-blue-600 transition-colors leading-snug mb-3">{post.title}</CardTitle>
                      <CardDescription className="text-slate-600 line-clamp-3 leading-relaxed">{post.excerpt}</CardDescription>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <div className="flex flex-wrap gap-2 mb-6">
                        {(post.tags || []).map((tag: string, i: number) => (
                          <Badge key={i} className="text-xs bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 border-0 hover-glow hover:scale-105" onClick={() => setSelectedTag(tag)}>
                            {tag}
                          </Badge>
                        ))}
                      </div>
                      <Link to={`/blog/${post.id}`}>
                        <Button variant="ghost" className="w-full magnetic-button hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 hover:text-blue-600 font-semibold group">
                          Lire l'article
                          <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
