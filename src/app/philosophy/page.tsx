import Section from "@/components/section";

export default function PhilosophyPage() {
  return (
    <Section title="Filosofía">
      <div className="glass p-8 mx-auto max-w-3xl text-center">
        <p className="text-xl italic">
          “Disciplina sobre motivación. Construyo soluciones simples y robustas,
          priorizando claridad, performance y valor real para el usuario.”
        </p>
        <p className="mt-6 text-white/80">
          Me enfoco en aprender rápido, escribir código mantenible, y entregar
          funcionalidades que resuelvan problemas concretos. Documentación clara,
          pruebas cuando importan, y obsesión por el detalle justo.
        </p>
      </div>
    </Section>
  );
}
