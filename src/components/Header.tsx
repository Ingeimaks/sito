import Link from "next/link";
import { SelettoreLingua } from "@/components/SelettoreLingua";
import { coppieArticoli } from "@/lib/articoli";
import { categorie, file, menuDi, pagine, sito, type Lingua } from "@/lib/sito";

const voceMenu =
  "font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink underline-offset-[6px] decoration-accent decoration-2 hover:underline";

const testi = {
  it: { home: "Ingeimaks, pagina iniziale", menu: "Menu principale", apri: "Apri il menu", cerca: "Cerca tra le guide", contatti: "Contatti", canale: "Canale YouTube" },
  en: { home: "Ingeimaks, home page", menu: "Main menu", apri: "Open the menu", cerca: "Search the guides", contatti: "Contact", canale: "YouTube channel" },
};

// Tutte le coppie di indirizzi italiano/inglese: pagine fisse, categorie e articoli tradotti.
function coppieLingue(): [string, string][] {
  return [
    ...Object.values(pagine).map((p): [string, string] => [p.it, p.en]),
    ...categorie.map((c): [string, string] => [`/category/${c.slug}/`, `/en/category/${c.en.slug}/`]),
    ...coppieArticoli(),
  ];
}

export function Header({ lingua }: { lingua: Lingua }) {
  const t = testi[lingua];
  const menu = menuDi(lingua);
  const coppie = coppieLingue();

  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-paper">
      <div className="mx-auto flex h-16 max-w-[76rem] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href={pagine.home[lingua]} className="flex items-center gap-2.5" aria-label={t.home}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={file("/brand/logo.png")} alt="" width={36} height={36} className="h-9 w-9" />
          <span className="font-display text-lg font-extrabold uppercase tracking-tight [font-stretch:125%]">Ingeimaks</span>
        </Link>

        <nav aria-label={t.menu} className="hidden items-center gap-7 md:flex">
          {menu.map((voce) => (
            <Link key={voce.href} href={voce.href} className={voceMenu}>
              {voce.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <Link
            href={`${pagine.progetti[lingua]}#cerca`}
            aria-label={t.cerca}
            title={t.cerca}
            className="flex h-10 w-10 items-center justify-center border-[1.5px] border-ink hover:bg-ink hover:text-paper"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-4-4" strokeLinecap="square" />
            </svg>
          </Link>
          <SelettoreLingua lingua={lingua} coppie={coppie} />
          <Link href={pagine.contatti[lingua]} className="btn btn-primary hidden !px-4 !py-2 text-sm lg:inline-flex">
            {t.contatti}
          </Link>

          {/* Menu per telefono: funziona senza JavaScript. */}
          <details className="group relative md:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center border-[1.5px] border-ink [&::-webkit-details-marker]:hidden"
              aria-label={t.apri}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
                <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </summary>
            <nav
              aria-label={t.menu}
              className="absolute right-0 top-12 flex w-64 flex-col border-[1.5px] border-ink bg-paper shadow-[6px_6px_0_var(--ink)]"
            >
              {[...menu, { href: pagine.contatti[lingua], label: t.contatti }].map((voce) => (
                <Link key={voce.href} href={voce.href} className="border-b px-4 py-3.5 font-mono text-sm uppercase tracking-[0.12em] hover:bg-paper-2">
                  {voce.label}
                </Link>
              ))}
              <a href={sito.youtube} className="px-4 py-3.5 font-mono text-sm uppercase tracking-[0.12em] text-accent hover:bg-paper-2" rel="noopener">
                {t.canale}
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
