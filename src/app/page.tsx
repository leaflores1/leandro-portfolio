import Link from "next/link";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Hola, soy <span className="text-[var(--primary)]">Leandro</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-6">
            Desarrollador web y estudiante avanzado de Ingeniería Electrónica.  
            Apasionado por el desarrollo Full-Stack, la ingeniería de datos y la
            creación de soluciones tecnológicas que impacten de forma positiva.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 justify-center">
            <Link className="rounded-md bg-[var(--azul)] hover:bg-[var(--primary)] px-5 py-3 font-medium"
              href="/projects">Ver mis proyectos</Link>
            <Link className="rounded-md bg-white/10 hover:bg-white/20 px-5 py-3 font-medium"
              href="/skills">Habilidades</Link>
            <Link className="rounded-md bg-white/10 hover:bg-white/20 px-5 py-3 font-medium"
              href="/certificates">Certificados</Link>
            <Link className="rounded-md bg-white/10 hover:bg-white/20 px-5 py-3 font-medium"
              href="/contact">Contacto</Link>
          </div>
        </div>
      </section>


      {/* MI CARRERA */}
      <section className="container-page my-4">
  <div className="glass-micarrera p-8 rounded-2xl text-center">
    <h2 className="text-4xl font-bold mb-4">Mi carrera</h2>
    <p className="text-white/80 mb-8">
      Conoce mi experiencia académica y profesional en tres áreas clave.
    </p>

    <div className="flex flex-wrap justify-center gap-4">
      <a
        href="/ingenieria-electronica"
        className="glass px-6 py-3 rounded-lg text-lg font-regular hover:bg-white/10"
      >
        Ingeniería Electrónica
      </a>
      <a
        href="/tecnicatura-programacion"
        className="glass px-6 py-3 rounded-lg text-lg font-regular hover:bg-white/10"
      >
        Tecnicatura en Programación
      </a>
      <a
        href="/ingenieria-datos"
        className="glass px-6 py-3 rounded-lg text-lg font-regular hover:bg-white/10"
      >
        Ingeniería de Datos
      </a>
    </div>
  </div>
</section>

    </>
  );
}
