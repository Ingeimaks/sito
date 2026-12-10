"use client";

// three.js viene caricato solo nel browser, dopo il resto della pagina:
// `ssr: false` è ammesso solo dentro un Client Component, per questo esiste questo involucro.

import dynamic from "next/dynamic";
import type { Scheda3DProps } from "./Scheda3D";

const Scheda3D = dynamic(() => import("./Scheda3D"), {
  ssr: false,
  // Segnaposto vuoto con lo stesso ingombro della scena: niente salti di layout, niente spinner.
  loading: () => <div aria-hidden style={{ position: "absolute", inset: 0 }} />,
});

export default function Scheda3DLazy(props: Scheda3DProps) {
  return <Scheda3D {...props} />;
}
