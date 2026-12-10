import type { NextConfig } from "next";

// Il sito viene esportato come semplici file HTML (cartella "out"), senza server.
// NEXT_PUBLIC_BASE_PATH serve solo per l'anteprima su GitHub Pages, dove il sito
// vive in una sottocartella (es. /sito). Con il dominio ingeimaks.it resta vuota.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  // Gli indirizzi finiscono con "/" come sul vecchio WordPress: /nome-articolo/
  trailingSlash: true,
  basePath: basePath || undefined,
  images: { unoptimized: true },
  // Pagina "non trovata" unica (src/app/global-not-found.tsx): serve perché il sito
  // ha due layout principali, uno per lingua.
  experimental: { globalNotFound: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
