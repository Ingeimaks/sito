import { formattaData } from "@/lib/sito";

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

function Play({ grande = false }: { grande?: boolean }) {
  return (
    <span
      className={`flex items-center justify-center rounded-full bg-background/85 text-primary ring-1 ring-primary/40 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground ${grande ? "h-14 w-14" : "h-10 w-10"}`}
    >
      <svg width={grande ? 20 : 14} height={grande ? 20 : 14} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  );
}

// Scheda classica: miniatura sopra, titolo e data sotto.
export function VideoCard({ video, mostraData = true }: { video: Video; mostraData?: boolean }) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.id}`}
      rel="noopener"
      className="group surface flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:bg-card-hover"
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`https://i.ytimg.com/vi/${video.id}/mqdefault.jpg`}
          alt=""
          loading="lazy"
          width={320}
          height={180}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3">
          <Play />
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-[0.95rem] font-semibold leading-snug">{titoloPulito(video.titolo)}</h3>
        {mostraData && (
          <p className="mt-auto font-mono text-xs text-muted-foreground">
            <time dateTime={video.data}>{formattaData(video.data)}</time>
          </p>
        )}
      </div>
    </a>
  );
}

// Scheda "copertina": miniatura a tutto campo con il titolo sopra l'immagine.
export function VideoCopertina({
  video,
  priorita = false,
  className = "",
}: {
  video: Video;
  priorita?: boolean;
  className?: string;
}) {
  return (
    <a
      href={`https://www.youtube.com/watch?v=${video.id}`}
      rel="noopener"
      className={`group surface relative block overflow-hidden transition-colors duration-300 hover:border-primary/60 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
        alt=""
        loading={priorita ? "eager" : "lazy"}
        fetchPriority={priorita ? "high" : "auto"}
        width={1280}
        height={720}
        className="aspect-video h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-4 sm:p-5">
        <Play grande />
        <div className="min-w-0">
          <h3 className="text-lg font-semibold leading-snug sm:text-xl">{titoloPulito(video.titolo)}</h3>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            <time dateTime={video.data}>{formattaData(video.data)}</time>
          </p>
        </div>
      </div>
    </a>
  );
}

// Short: scheda verticale 9:16 con la miniatura verticale di YouTube.
export function ShortCard({ video }: { video: Video }) {
  return (
    <a
      href={`https://www.youtube.com/shorts/${video.id}`}
      rel="noopener"
      className="group surface relative block aspect-[9/16] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/60"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`https://i.ytimg.com/vi/${video.id}/oar2.jpg`}
        alt=""
        loading="lazy"
        width={405}
        height={720}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      <span className="absolute left-2.5 top-2.5 rounded-full bg-background/75 px-2 py-0.5 font-mono text-[0.625rem] uppercase tracking-[0.14em] text-primary backdrop-blur-sm">
        Short
      </span>
      <div className="absolute inset-x-0 bottom-0 p-3">
        <h3 className="line-clamp-3 text-sm font-semibold leading-snug">{titoloPulito(video.titolo)}</h3>
        <p className="mt-1 font-mono text-[0.6875rem] text-muted-foreground">
          <time dateTime={video.data}>{formattaData(video.data)}</time>
        </p>
      </div>
    </a>
  );
}
