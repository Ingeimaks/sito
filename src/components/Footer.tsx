import Link from "next/link";
import { categorie, file, menu, sito, social } from "@/lib/sito";

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-card/40">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={file("/brand/logo.png")} alt="" width={32} height={32} className="h-8 w-8" />
            <span className="font-mono text-sm font-semibold tracking-[0.18em]">INGEIMAKS</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Elettronica, IoT, edge AI e stampa 3D spiegati con progetti veri. Di Giovanni Mannara.
          </p>
          <a href={`mailto:${sito.email}`} className="mt-4 inline-block font-mono text-sm text-primary hover:underline">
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
              <a href={s.url} rel="noopener" className="text-sm text-muted-foreground hover:text-foreground">
                {s.label}
              </a>
            </li>
          ))}
        </FooterColonna>
      </div>

      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Giovanni Mannara (Ingeimaks). Tutti i diritti riservati.</p>
          <p className="flex gap-4">
            <Link href="/privacy/" className="hover:text-foreground">
              Privacy e cookie
            </Link>
            <a href={sito.mediakit} rel="noopener" className="hover:text-foreground">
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
      <h2 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">{titolo}</h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="text-sm text-muted-foreground hover:text-foreground">
        {children}
      </Link>
    </li>
  );
}
