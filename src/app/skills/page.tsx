import Section from "@/components/section";

const skills = {
  Lenguajes: ["TypeScript", "JavaScript", "Python", "SQL", "C"],
  Frontend: ["React", "Next.js", "TailwindCSS"],
  Backend: ["Node.js", "Express", "NestJS"],
  Datos: ["PostgreSQL", "MySQL", "SQLite", "Pandas"],
  DevOps: ["Git", "Docker"],
};

export default function SkillsPage() {
  return (
    <Section title="Habilidades">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(skills).map(([cat, list]) => (
          <div key={cat} className="glass p-6">
            <h3 className="font-semibold mb-3">{cat}</h3>
            <div className="flex flex-wrap gap-2">
              {list.map((s) => (
                <span key={s} className="text-xs px-2 py-1 rounded-full bg-white/10 border border-white/10">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
