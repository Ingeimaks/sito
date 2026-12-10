"use client";

// three.js è pesante: lo carichiamo solo nel browser (`ssr: false` è ammesso solo dentro un
// Client Component), solo quando la figura sta per entrare nello schermo e solo quando il
// browser ha finito le cose più urgenti. Così non rallenta l'apertura della pagina.

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Scheda3DProps } from "./Scheda3D";

const Scheda3D = dynamic(() => import("./Scheda3D"), {
  ssr: false,
  // Segnaposto vuoto con lo stesso ingombro della scena: niente salti di layout, niente spinner.
  loading: () => <div aria-hidden style={{ position: "absolute", inset: 0 }} />,
});

export default function Scheda3DLazy(props: Scheda3DProps) {
  const segnaposto = useRef<HTMLDivElement>(null);
  const [pronta, setPronta] = useState(false);

  useEffect(() => {
    const elemento = segnaposto.current;
    if (!elemento) return;

    let attesa: number | undefined;
    const quandoLibero = () => {
      if ("requestIdleCallback" in window) {
        attesa = window.requestIdleCallback(() => setPronta(true), { timeout: 1500 });
      } else {
        attesa = setTimeout(() => setPronta(true), 300) as unknown as number;
      }
    };

    const osservatore = new IntersectionObserver(
      (voci) => {
        if (voci.some((v) => v.isIntersecting)) {
          osservatore.disconnect();
          quandoLibero();
        }
      },
      { rootMargin: "200px" },
    );
    osservatore.observe(elemento);

    return () => {
      osservatore.disconnect();
      if (attesa === undefined) return;
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(attesa);
      else clearTimeout(attesa);
    };
  }, []);

  if (pronta) return <Scheda3D {...props} />;
  return <div ref={segnaposto} aria-hidden style={{ position: "absolute", inset: 0 }} />;
}
