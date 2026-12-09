// Apertura delle pagine interne: etichetta, titolo e una riga di introduzione.

export function Testata({
  etichetta,
  titolo,
  children,
}: {
  etichetta: string;
  titolo: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b">
      <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_75%)]" aria-hidden="true" />
      <div className="absolute -right-32 -top-48 h-[28rem] w-[28rem] rounded-full bg-primary/10 blur-[110px]" aria-hidden="true" />
      <div className="section relative !py-14 md:!py-20">
        <p className="eyebrow">
          <span className="led" aria-hidden="true" />
          {etichetta}
        </p>
        <h1 className="mt-5 max-w-3xl text-balance text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl">{titolo}</h1>
        {children && <div className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}
