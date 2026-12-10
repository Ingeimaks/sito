import { formattaData, type Lingua } from "@/lib/sito";

export type Video = {
  id: string;
  titolo: string;
  data: string;
  visualizzazioni: number | null;
};

// I titoli su YouTube hanno spesso emoji: sul sito li mostriamo puliti.
export function titoloPulito(titolo: string) {
  return titolo
    .replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// Quadratino rosso con il triangolo "play", nell'angolo della miniatura.
function Play({ grande = false }: { grande?: boolean }) {
  return (
    <span
      className={`absolute bottom-0 left-0 flex items-center justify-center bg-accent text-white transition-colors group-hover:bg-paper group-hover:text-ink ${grande ? "h-14 w-16" : "h-9 w-10"}`}
    >
      <svg width={grande ? 18 : 12} height={grande ? 18 : 12} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M7 4v16l13-8z" />
      </svg>
    </span>
  );
}

// Video principale: miniatura grande, titolo sotto. Pensato per la fascia scura.
export function VideoGrande({ video, lingua }: { video: Video; lingua: Lingua }) {
  return (
    <a href={`https://www.youtube.com/watch?v=${video.id}`} rel="noopener" className="group block">
      <div className="relative overflow-hidden border border-paper/30">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
          alt=""
          loading="lazy"
          width={1280}
          height={720}
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <Play grande />
      </div>
      <p className="mt-4 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-paper/60">
        {lingua === "it" ? "Ultimo video" : "Latest video"} · <time dateTime={video.data}>{formattaData(video.data, lingua)}</time>
      </p>
      <h3 className="mt-2 text-2xl leading-tight decoration-accent decoration-2 underline-offset-4 group-hover:underline sm:text-3xl">
        {titoloPulito(video.titolo)}
      </h3>
    </a>
  );
}

// Riga dell'elenco video: numero, miniatura piccola, titolo e data.
export function VideoRiga({ video, numero, lingua }: { video: Video; numero: number; lingua: Lingua }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.id}`}
      rel="noopener"
      className="group grid grid-cols-[1.75rem_7rem_1fr] items-center gap-4 border-t border-paper/20 py-4 last:border-b sm:grid-cols-[2rem_8.5rem_1fr]"
    >
      <span className="font-mono text-xs text-paper/50">{String(numero).padStart(2, "0")}</span>
      <span className="relative block overflow-hidden border border-paper/30">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`}
          alt=""
          loading="lazy"
          width={320}
          height={180}
          className="aspect-video w-full object-cover"
        />
      </span>
      <span>
        <span className="block font-semibold leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">
          {titoloPulito(video.titolo)}
        </span>
        <time dateTime={video.data} className="mt-1 block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-paper/50">
          {formattaData(video.data, lingua)}
        </time>
      </span>
    </a>
  );
}

// Short: miniatura verticale 9:16, titolo sotto.
export function ShortCard({ video, lingua }: { video: Video; lingua: Lingua }) {
  return (
    <a href={`https://www.youtube.com/shorts/${video.id}`} rel="noopener" className="group block">
      <div className="relative overflow-hidden border border-paper/30">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
          alt=""
          loading="lazy"
          width={405}
          height={720}
          className="aspect-[9/16] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <Play />
      </div>
      <h4 className="mt-3 line-clamp-3 text-sm font-semibold leading-snug decoration-accent decoration-2 underline-offset-4 group-hover:underline">
        {titoloPulito(video.titolo)}
      </h4>
      <time dateTime={video.data} className="mt-1 block font-mono text-[0.625rem] uppercase tracking-[0.12em] text-paper/50">
        {formattaData(video.data, lingua)}
      </time>
    </a>
  );
}
