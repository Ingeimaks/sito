import Link from "next/link";
import numeri from "@/data/numeri.json";
import { categorie, file, menu, sito, social } from "@/lib/sito";

// Il piè di pagina è disegnato come il cartiglio di una tavola tecnica:
// riquadri con titolo, autore, data e revisione.
export function Footer() {
  const [anno, mese] = numeri.aggiornato.split("-");
  const celle = [
    { voce: "Titolo", valore: "Sito ufficiale" },
    { voce: "Disegnato da", valore: "G. Mannara" },
    { voce: "Revisione", valore: `${mese}.${anno}` },
    { voce: "Foglio", valore: "1 / 1" },
  ];

  return (
    <footer className="mt-auto border-t border-ink bg-paper">
      <div className="mx-auto grid max-w-[76rem] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <p className="max-w-xs leading-relaxed text-muted-foreground">
            Elettronica, IoT, edge AI e stampa 3D spiegati con progetti veri.
          </p>
          <a href={`mailto:${sito.email}`} className="mt-4 inline-block font-mono text-sm underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
            {sito.email}
          </a>
        </div>

        <FooterColonna titolo="Sito">
          {menu.map((voce) => (
            <FooterLink key={voce.href} href={voce.href}>
              {voce.label}
            </FooterLink>
          ))}
          <FooterLink href="/contattami/">Contatti</FooterLink>
        </FooterColonna>

        <FooterColonna titolo="Argomenti">
          {categorie.map((c) => (
            <FooterLink key={c.slug} href={`/category/${c.slug}/`}>
              {c.nome}
            </FooterLink>
          ))}
        </FooterColonna>

        <FooterColonna titolo="Seguimi">
          {social.map((s) => (
            <li key={s.chiave}>
              <a href={s.url} rel="noopener" className="text-sm hover:text-accent">
                {s.label}
              </a>
            </li>
          ))}
        </FooterColonna>
      </div>

      {/* Cartiglio */}
      <div className="mx-auto max-w-[76rem] px-5 pb-8 sm:px-8">
        <dl className="grid grid-cols-2 gap-px border-[1.5px] border-ink bg-ink sm:grid-cols-[auto_repeat(4,1fr)]">
          <div className="col-span-2 flex items-center gap-3 bg-paper px-4 py-3 sm:col-span-1">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={file("/brand/logo.png")} alt="" width={36} height={36} className="h-9 w-9" />
            <span className="font-display text-base font-extrabold uppercase [font-stretch:125%]">Ingeimaks</span>
          </div>
          {celle.map((c) => (
            <div key={c.voce} className="bg-paper px-4 py-2.5">
              <dt className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">{c.voce}</dt>
              <dd className="mt-0.5 font-mono text-sm">{c.valore}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex flex-col gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Giovanni Mannara (Ingeimaks). Tutti i diritti riservati.</p>
          <p className="flex gap-5">
            <Link href="/privacy/" className="hover:text-ink">
              Privacy e cookie
            </Link>
            <a href={sito.mediakit} rel="noopener" className="hover:text-ink">
              Media kit
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterColonna({ titolo, children }: { titolo: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="etichetta">{titolo}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm hover:text-accent">
        {children}
      </Link>
    </li>
  );
}
