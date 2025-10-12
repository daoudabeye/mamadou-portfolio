import type { Route } from "./+types/blog.$id";
import { useParams, Link } from "react-router";
import { Calendar, ArrowLeft } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";

export function meta({ params }: Route.MetaArgs) {
  return [{ title: `Article ${params.id} - Blog` }];
}

export default function BlogDetail() {
  const params = useParams();
  const postId = params.id;

  // Fallback demo data; replace with real loader when API is wired
  const post = {
    id: postId,
    title: "Les meilleures pratiques en architecture logicielle moderne",
    date: "15 Jan 2024",
    readTime: "8 min",
    tags: ["Architecture", "Best Practices", "Software Design"],
    content:
      "L'architecture logicielle moderne repose sur des principes éprouvés: modularité, séparation des responsabilités, testabilité et observabilité. Dans cet article, nous explorons des patterns et des exemples concrets pour concevoir des systèmes robustes et évolutifs...",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <div className="h-16 lg:h-20" />

      <article className="container mx-auto px-4 max-w-3xl py-10 bg-white rounded-2xl shadow-sm">
        <Link to="/blog" className="inline-block mb-6">
          <Button variant="outline" className="border-slate-300">
            <ArrowLeft className="mr-2" size={16} /> Retour au blog
          </Button>
        </Link>

        <header className="mb-6">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 gradient-text">{post.title}</h1>
          <div className="flex items-center gap-3 text-sm text-slate-500">
            <Calendar size={16} />
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <Badge key={tag} className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 border-0">{tag}</Badge>
            ))}
          </div>
        </header>

        <section className="prose prose-slate max-w-none">
          <p className="text-slate-700 leading-relaxed">
            {post.content}
          </p>
        </section>
      </article>
    </div>
  );
}
