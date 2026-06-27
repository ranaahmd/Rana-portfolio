export default function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="section-line py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <p className="eyebrow mb-3">{eyebrow}</p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-paper sm:text-4xl">
          {title}
        </h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
