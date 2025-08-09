import Section from "@/components/section";
import ProjectCard from "@/components/project-card";
import { projects } from "@/data/projects";

export const metadata = { title: "Proyectos | Leandro Flores" };

export default function ProjectsPage() {
  return (
    <Section
      title="Proyectos"
      subtitle="Grid 3×N con tarjetas volteables por click."
    >
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
        {projects.map((p) => (
          <ProjectCard key={p.slug} p={p} />
        ))}
      </div>
    </Section>
  );
}
