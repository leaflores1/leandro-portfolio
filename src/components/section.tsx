export default function Section({
  id,
  title,
  subtitle,
  children,
}: {
  id?: string;
  title: string;
  subtitle?: string;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-4 py-16">
      <header className="mb-10 text-center">
        <h2 className="text-3xl md:text-4xl font-bold">{title}</h2>
        {subtitle && (
          <p className="mt-2 text-white/70 max-w-2xl mx-auto">{subtitle}</p>
        )}
      </header>
      {children}
    </section>
  );
}
