import Section from "@/components/section";

export const metadata = { title: "Tecnicatura Programación" };

export default function IngenieriaElectronica() {
  return (
    <Section
      title="Ingeniería Electrónica"
      subtitle="Mi trayectoria y aprendizajes en la carrera."
    >
      <p className="text-white/80 leading-relaxed">
        Actualmente curso el 4° año en la UTN-FRM, con más del 50% de la carrera aprobada.
        Mi enfoque principal está en sistemas embebidos, IoT y software para ingeniería.
      </p>
    </Section>
  );
}
