import Section from "@/components/section";

const certs = [
  {
    title: "Bases de Datos SQL — ICARO / UNC (30h)",
    id: "DB250302",
    image: "/images/icaro-sql.png", // subí tu captura
    url: "", // link público si lo alojás en Drive/GitHub
  },
  // Agrega IBM Full Stack cuando lo tengas
];

export default function CertificatesPage() {
  return (
    <Section title="Certificados">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {certs.map((c) => (
          <a key={c.id} href={c.url || "#"} target={c.url ? "_blank" : "_self"}
             className="glass p-4 hover:scale-[1.02] transition block">
            <div className="aspect-video bg-white/5 rounded mb-3 flex items-center justify-center overflow-hidden">
              {c.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.image} alt={c.title} className="object-cover w-full h-full" />
              ) : (
                <span className="text-white/50">Sube una imagen</span>
              )}
            </div>
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-xs text-white/60 mt-1">ID: {c.id}</p>
          </a>
        ))}
      </div>
    </Section>
  );
}
