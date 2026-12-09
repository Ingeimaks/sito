"use client";

// I video dentro gli articoli sono semplici immagini con link a YouTube.
// Al clic l'immagine viene sostituita dal player (dominio youtube-nocookie),
// così YouTube non carica nulla finché il lettore non lo chiede.

import { useEffect } from "react";

export function AttivaVideo() {
  useEffect(() => {
    function alClic(evento: MouseEvent) {
      const link = (evento.target as HTMLElement).closest<HTMLAnchorElement>("a[data-yt]");
      if (!link) return;
      evento.preventDefault();
      const player = document.createElement("iframe");
      player.src = `https://www.youtube-nocookie.com/embed/${link.dataset.yt}?autoplay=1&rel=0`;
      player.title = "Video YouTube";
      player.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      player.allowFullscreen = true;
      link.replaceWith(player);
    }
    document.addEventListener("click", alClic);
    return () => document.removeEventListener("click", alClic);
  }, []);

  return null;
}
