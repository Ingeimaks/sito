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
