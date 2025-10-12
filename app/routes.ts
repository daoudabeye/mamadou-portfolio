import { type RouteConfig, index } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  { path: "about", file: "routes/about.tsx" },
  { path: "portfolio", file: "routes/portfolio.tsx" },
  { path: "services", file: "routes/services.tsx" },
  { path: "projects", file: "routes/projects.tsx" },
  { path: "blog", file: "routes/blog.tsx" },
  { path: "blog/:id", file: "routes/blog.$id.tsx" },
  { path: "contact", file: "routes/contact.tsx" },
  { path: "*", file: "routes/not-found.tsx" },
] satisfies RouteConfig;
