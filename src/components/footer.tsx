export default function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-8 text-center text-sm text-white/70">
        © {new Date().getFullYear()} Leandro Flores — Hecho con Next.js & Tailwind.
      </div>
    </footer>
  );
}
