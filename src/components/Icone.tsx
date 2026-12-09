// Icone disegnate a mano in SVG, senza librerie esterne.

export function Freccia() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconaYoutube() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.6.4 7.8.4 7.8.4s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15V9l5.2 3L10 15Z" />
    </svg>
  );
}

export function IconaMail() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </svg>
  );
}

export function IconaCategoria({ slug }: { slug: string }) {
  const comuni = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (slug) {
    case "progetti-esp32": // integrato con piedini
      return (
        <svg {...comuni}>
          <rect x="7" y="7" width="10" height="10" rx="1.5" />
          <path d="M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3" />
        </svg>
      );
    case "progetti-esp8266": // Wi-Fi
      return (
        <svg {...comuni}>
          <path d="M4 10a12 12 0 0 1 16 0M7 13.5a7.5 7.5 0 0 1 10 0M10 17a3 3 0 0 1 4 0" />
          <circle cx="12" cy="19.5" r="0.6" fill="currentColor" />
        </svg>
      );
    case "progetti-arduino": // scheda con connettori
      return (
        <svg {...comuni}>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <path d="M7 6V4M10 6V4M13 6V4M16 6V4M8 18v2M12 18v2M16 18v2" />
          <circle cx="8" cy="12" r="1.5" />
          <path d="M13 11h4M13 14h3" />
        </svg>
      );
    case "progetti-raspberry-pi": // terminale
      return (
        <svg {...comuni}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M7 10l3 2.5L7 15M12.5 15H17" />
        </svg>
      );
    case "progetti-stampa-3d": // cubo
      return (
        <svg {...comuni}>
          <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="M4 7.5l8 4.5 8-4.5M12 12v9" />
        </svg>
      );
    default: // recensioni: spunta
      return (
        <svg {...comuni}>
          <circle cx="12" cy="12" r="8.5" />
          <path d="M8.5 12.2l2.4 2.4 4.6-5" />
        </svg>
      );
  }
}
