"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/experience", label: "Experiencia" },
  { href: "/projects", label: "Proyectos" },
  { href: "/skills", label: "Habilidades" },
  { href: "/certificates", label: "Certificados" },
  { href: "/philosophy", label: "Filosofía" }, // cambiá si tu ruta es /filosofia
  { href: "/contact", label: "Contacto" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="backdrop-blur bg-[#0b1221]/70 border-b border-white/10">
        <nav className="mx-auto max-w-8xl px-12 py-2 flex items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight text-white">
            Mi <span className="text-[var(--primary)]">Portfolio</span>
          </Link>

          {/* SIEMPRE visible en todas las resoluciones */}
          <button
            className="py-2 -mr-4 rounded-lg hover:bg-white/10 text-white"
            onClick={() => setOpen((s) => !s)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            {/* podés reemplazar por un ícono si querés */}
            ☰
          </button>
        </nav>

        {/* Menú desplegable (mismo para mobile/desktop) */}
        {open && (
          <ul className="px-4 pb-4 space-y-1 border-t border-white/10">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className={`block py-2 text-center transition ${
                      active
                        ? "text-[var(--primary)]"
                        : "text-white/90 hover:text-[var(--accent)]"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </header>
  );
}
