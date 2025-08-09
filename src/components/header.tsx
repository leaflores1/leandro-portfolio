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
  { href: "/philosophy", label: "Filosofía" },
  { href: "/contact", label: "Contacto" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <div className="backdrop-blur bg-[#0b1221]/70 border-b border-white/10">
        <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <Link href="/" className="font-semibold tracking-tight text-white">
            Leandro <span className="text-[var(--primary)]">Flores</span>
          </Link>

          <button
            className="md:hidden p-2 rounded-lg hover:bg-white/10"
            onClick={() => setOpen((s) => !s)}
            aria-label="Abrir menú"
          >
            ☰
          </button>

          <ul className="hidden md:flex gap-6 text-sm">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className={`hover:text-[var(--accent)] transition ${
                      active ? "text-[var(--primary)]" : "text-white/90"
                    }`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {open && (
          <ul className="md:hidden px-4 pb-4 space-y-2 border-t border-white/10">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block py-2 text-white/90 hover:text-[var(--accent)]"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
