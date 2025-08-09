import Link from "next/link";
import Section from "@/components/section";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="text-center py-24">
        <h1 className="text-5xl md:text-6xl font-bold mb-5"
            style={{
              background: "linear-gradient(90deg, var(--primary), var(--accent))",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}>
          Hola, soy Leandro
        </h1>

        <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
          Desarrollador web y estudiante avanzado de Ingeniería Electrónica.
          Me enfoco en <strong>soluciones full‑stack</strong>, datos y software moderno con Next.js.
        </p>

        <div className="mt-10 flex flex-wrap gap-4 justify-center">
          <Link className="rounded-md bg-[var(--primary)] hover:bg-[var(--accent)] px-5 py-3 font-medium"
            href="/projects">Ver mis proyectos</Link>
          <Link className="rounded-md bg-white/10 hover:bg-white/20 px-5 py-3 font-medium"
            href="/skills">Habilidades</Link>
          <Link className="rounded-md bg-white/10 hover:bg-white/20 px-5 py-3 font-medium"
            href="/certificates">Certificados</Link>
          <Link className="rounded-md bg-white/10 hover:bg-white/20 px-5 py-3 font-medium"
            href="/contact">Contacto</Link>
        </div>
      </section>

      {/* CTA de secciones */}
      <Section
        title="¿Qué vas a encontrar?"
        subtitle="Una selección de proyectos, experiencia, habilidades y mi filosofía de trabajo."
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { href: "/experience", t: "Experiencia" },
            { href: "/projects", t: "Proyectos" },
            { href: "/skills", t: "Habilidades" },
            { href: "/certificates", t: "Certificados" },
          ].map((x) => (
            <a key={x.href}
               href={x.href}
               className="glass p-6 text-center hover:scale-[1.02] transition block">
              <h3 className="font-semibold text-lg">{x.t}</h3>
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
