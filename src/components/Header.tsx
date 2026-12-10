import Link from "next/link";
import { file, menu, sito } from "@/lib/sito";

const voceMenu =
  "font-mono text-xs font-medium uppercase tracking-[0.14em] text-ink underline-offset-[6px] decoration-accent decoration-2 hover:underline";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-paper">
      <div className="mx-auto flex h-16 max-w-[76rem] items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Ingeimaks, pagina iniziale">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={file("/brand/logo.png")} alt="" width={36} height={36} className="h-9 w-9" />
          <span className="font-display text-lg font-extrabold uppercase tracking-tight [font-stretch:125%]">Ingeimaks</span>
        </Link>

        <nav aria-label="Menu principale" className="hidden items-center gap-7 md:flex">
          {menu.map((voce) => (
            <Link key={voce.href} href={voce.href} className={voceMenu}>
              {voce.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contattami/" className="btn btn-primary hidden !px-4 !py-2 text-sm sm:inline-flex">
            Contatti
          </Link>

          {/* Menu per telefono: funziona senza JavaScript. */}
          <details className="group relative md:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center border-[1.5px] border-ink [&::-webkit-details-marker]:hidden"
              aria-label="Apri il menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" aria-hidden="true">
                <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
                <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </summary>
            <nav
              aria-label="Menu principale"
              className="absolute right-0 top-12 flex w-64 flex-col border-[1.5px] border-ink bg-paper shadow-[6px_6px_0_var(--ink)]"
            >
              {[...menu, { href: "/contattami/", label: "Contatti" }].map((voce) => (
                <Link key={voce.href} href={voce.href} className="border-b px-4 py-3.5 font-mono text-sm uppercase tracking-[0.12em] hover:bg-paper-2">
                  {voce.label}
                </Link>
              ))}
              <a href={sito.youtube} className="px-4 py-3.5 font-mono text-sm uppercase tracking-[0.12em] text-accent hover:bg-paper-2" rel="noopener">
                Canale YouTube
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
