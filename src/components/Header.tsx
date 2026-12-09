import Link from "next/link";
import { file, menu, sito } from "@/lib/sito";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" aria-label="Ingeimaks, pagina iniziale">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={file("/brand/logo.png")} alt="" width={36} height={36} className="h-9 w-9" />
          <span className="font-mono text-sm font-semibold tracking-[0.18em]">INGEIMAKS</span>
        </Link>

        <nav aria-label="Menu principale" className="hidden items-center gap-1 md:flex">
          {menu.map((voce) => (
            <Link
              key={voce.href}
              href={voce.href}
              className="rounded-full px-3.5 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              {voce.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/contattami/" className="btn btn-primary hidden !py-2 text-sm sm:inline-flex">
            Contatti
          </Link>

          {/* Menu per telefono: funziona senza JavaScript. */}
          <details className="group relative md:hidden">
            <summary
              className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-border-strong [&::-webkit-details-marker]:hidden"
              aria-label="Apri il menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
                <path className="hidden group-open:block" d="M6 6l12 12M18 6L6 18" />
              </svg>
            </summary>
            <nav
              aria-label="Menu principale"
              className="absolute right-0 top-12 flex w-60 flex-col gap-1 rounded-2xl border border-border-strong bg-card p-2 shadow-2xl shadow-black/50"
            >
              {[...menu, { href: "/contattami/", label: "Contatti" }].map((voce) => (
                <Link key={voce.href} href={voce.href} className="rounded-xl px-4 py-3 text-base hover:bg-muted">
                  {voce.label}
                </Link>
              ))}
              <a href={sito.youtube} className="rounded-xl px-4 py-3 text-base text-primary hover:bg-muted" rel="noopener">
                Canale YouTube
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
