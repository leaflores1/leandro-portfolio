import type { Project } from "@/types/project";

export const projects: Project[] = [
  {
    slug: "notas-fullstack",
    title: "Notas Full‑Stack (NestJS + React + Postgres)",
    summary: "CRUD con auth JWT, etiquetas y filtros. Arquitectura en capas.",
    description:
      "Aplicación de notas con NestJS (API REST), React, PostgreSQL y Prisma. Incluye autenticación JWT, roles y filtrado avanzado.",
    stack: ["NestJS", "React", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
    repo: "https://github.com/tuuser/notas-fullstack",
    demo: "",
    image: "/images/notas.png",
  },
  {
    slug: "scraper-playwright",
    title: "Scraper con Playwright",
    summary: "Login automático, descarga y parseo de PDFs.",
    description:
      "Automatiza el acceso, desbloqueo y descarga de documentos, con parsing para extraer contenido útil.",
    stack: ["TypeScript", "Playwright", "Node.js"],
    repo: "https://github.com/tuuser/scraper-playwright",
    image: "/images/scraper.png",
  },
  {
    slug: "dashboard-datos",
    title: "Dashboard de datos",
    summary: "ETL simple + consultas SQL + visualizaciones.",
    description:
      "Ingesta desde CSV, limpieza con Python y visualización en web. Consultas SQL para KPIs.",
    stack: ["Python", "Pandas", "SQLite", "Next.js"],
    repo: "https://github.com/tuuser/dashboard-datos",
    image: "/images/dashboard.png",
  },
];
