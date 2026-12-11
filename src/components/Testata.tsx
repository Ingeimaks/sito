import numeri from "@/data/numeri.json";

// Apertura delle pagine interne: riga d'intestazione da scheda tecnica, titolo e introduzione.
export function Testata({
  etichetta,
  titolo,
  children,
}: {
  etichetta: string;
  titolo: React.ReactNode;
  children?: React.ReactNode;
}) {
  const [anno, mese] = numeri.aggiornato.split("-");

  return (
    <section className="relative border-b border-ink">
      <div className="bg-grid absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[76rem] px-5 sm:px-8">
        <p className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b py-3 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted-foreground">
          <span>
            Ingeimaks · <span className="text-accent">{etichetta}</span>
          </span>
          <span>
            Rev. {mese}.{anno}
          </span>
        </p>
        <div className="py-12 md:py-16">
          <h1 className="titolo max-w-4xl text-balance text-[1.6rem] min-[360px]:text-[1.75rem] min-[390px]:text-[1.9rem] min-[420px]:text-4xl sm:text-5xl lg:text-6xl">{titolo}</h1>
          {children && <div className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{children}</div>}
        </div>
      </div>
    </section>
  );
}
