import Section from "@/components/section";

export default function ExperiencePage() {
  return (
    <Section title="Experiencia"
             subtitle="Prácticas, trabajos freelance, ayudantías y proyectos relevantes.">
      <ol className="relative border-s border-white/10 ms-3">
        <li className="mb-10 ms-6">
          <span className="absolute -start-3 top-1.5 w-5 h-5 rounded-full bg-[var(--primary)]"></span>
          <h3 className="font-semibold">Ayudante de Cátedra — Informática II (POO, C)</h3>
          <p className="text-white/70 text-sm">UTN‑FRM · 2023‑2024</p>
          <p className="mt-2 text-white/80">
            Asistencia en prácticas, resolución de ejercicios y apoyo a estudiantes.
          </p>
        </li>
        {/* Agregá más items */}
      </ol>
    </Section>
  );
}
