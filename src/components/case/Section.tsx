export default function Section({
  title,
  children,
  intro,
}: {
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-12">
      <h2 className="text-xl md:text-2xl font-medium">{title}</h2>
      {intro ? <p className="text-muted mt-2 max-w-2xl">{intro}</p> : null}
      <div className="mt-4 space-y-3">{children}</div>
    </section>
  );
}
