import Section from "@/components/section";

export default function ContactPage() {
  return (
    <Section title="Contacto" subtitle="Hablemos de tu proyecto o posición abierta.">
      <div className="glass max-w-xl mx-auto p-6">
        <form action="https://formspree.io/f/your-id" method="POST" className="space-y-4">
          <input name="name" placeholder="Nombre" className="w-full bg-white/10 border border-white/10 rounded px-3 py-2" required />
          <input type="email" name="email" placeholder="Email" className="w-full bg-white/10 border border-white/10 rounded px-3 py-2" required />
          <textarea name="message" placeholder="Mensaje" rows={5} className="w-full bg-white/10 border border-white/10 rounded px-3 py-2" required />
          <button className="w-full rounded-md bg-[var(--primary)] hover:bg-[var(--accent)] px-5 py-3 font-medium">
            Enviar
          </button>
        </form>
        <div className="text-center text-white/70 mt-6">
          o escríbeme: <a className="underline" href="mailto:lea312full@gmail.com">lea312full@gmail.com</a>
        </div>
      </div>
    </Section>
  );
}
