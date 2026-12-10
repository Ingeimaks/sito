import Link from "next/link";
import numeri from "@/data/numeri.json";
import { categoriaIn, categorie, file, menuDi, pagine, sito, social, type Lingua } from "@/lib/sito";

const testi = {
  it: {
    motto: "Elettronica, IoT, edge AI e stampa 3D spiegati con progetti veri.",
    sito: "Sito",
    argomenti: "Argomenti",
    seguimi: "Seguimi",
    contatti: "Contatti",
    celle: [
      ["Titolo", "Sito ufficiale"],
      ["Disegnato da", "G. Mannara"],
    ],
    revisione: "Revisione",
    foglio: "Foglio",
    diritti: "Tutti i diritti riservati.",
    privacy: "Privacy e cookie",
  },
  en: {
    motto: "Electronics, IoT, edge AI and 3D printing explained through real projects.",
    sito: "Site",
    argomenti: "Topics",
    seguimi: "Follow",
    contatti: "Contact",
    celle: [
      ["Title", "Official website"],
      ["Drawn by", "G. Mannara"],
    ],
    revisione: "Revision",
    foglio: "Sheet",
    diritti: "All rights reserved.",
    privacy: "Privacy and cookies",
  },
};

// Il piè di pagina è disegnato come il cartiglio di una tavola tecnica:
// riquadri con titolo, autore, data e revisione.
export function Footer({ lingua }: { lingua: Lingua }) {
  const t = testi[lingua];
  const [anno, mese] = numeri.aggiornato.split("-");
  const celle = [...t.celle, [t.revisione, `${mese}.${anno}`], [t.foglio, "1 / 1"]];

  return (
    <footer className="mt-auto border-t border-ink bg-paper">
      <div className="mx-auto grid max-w-[76rem] gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <p className="max-w-xs leading-relaxed text-muted-foreground">{t.motto}</p>
          <a href={`mailto:${sito.email}`} className="mt-4 inline-block font-mono text-sm underline decoration-accent decoration-2 underline-offset-4 hover:text-accent">
            {sito.email}
          </a>
        </div>

        <FooterColonna titolo={t.sito}>
          {menuDi(lingua).map((voce) => (
            <FooterLink key={voce.href} href={voce.href}>
              {voce.label}
            </FooterLink>
          ))}
          <FooterLink href={pagine.contatti[lingua]}>{t.contatti}</FooterLink>
        </FooterColonna>

        <FooterColonna titolo={t.argomenti}>
          {categorie.map((c) => {
            const cat = categoriaIn(c, lingua);
            return (
              <FooterLink key={c.slug} href={cat.href}>
                {cat.nome}
              </FooterLink>
            );
          })}
        </FooterColonna>

        <FooterColonna titolo={t.seguimi}>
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
          {celle.map(([voce, valore]) => (
            <div key={voce} className="bg-paper px-4 py-2.5">
              <dt className="font-mono text-[0.625rem] uppercase tracking-[0.14em] text-muted-foreground">{voce}</dt>
              <dd className="mt-0.5 font-mono text-sm">{valore}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 flex flex-col gap-2 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Giovanni Mannara (Ingeimaks). {t.diritti}
          </p>
          <p className="flex gap-5">
            <Link href={pagine.privacy[lingua]} className="hover:text-ink">
              {t.privacy}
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
      <p className="etichetta">{titolo}</p>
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
