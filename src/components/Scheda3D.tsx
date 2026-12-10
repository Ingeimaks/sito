"use client";

// Scena 3D dell'apertura: una scheda di sviluppo ESP32 "DevKit a 38 pin" appoggiata sulla carta.
// PCB nero con serigrafia bianca, modulo radio con schermo metallico e antenna a serpentina,
// due file di pin dorati, micro-USB, pulsanti EN/BOOT, integrati, passivi e due LED.
// Sopra il canvas quattro etichette tecniche seguono i componenti. Render solo quando è visibile.

import * as React from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type Scheda3DProps = {
  etichetta: string;
  anno: string;
  callout?: boolean;
  onErrore?: () => void;
};

// Misure in centimetri: la scheda vera è circa 54 x 28 mm, spessa 1,6 mm.
const W = 5.4;
const D = 2.8;
const T = 0.16;
const TOP = T + 0.003;
const TEX_W = 2048;
const TEX_H = Math.round((TEX_W * D) / W);
const S = TEX_W / W; // pixel per unità

const PASSO = 0.254;
const N_PIN = 19;
const FILA_Z = 1.27;
const pinX = (i: number) => ((N_PIN - 1) / 2 - i) * PASSO; // il pin 0 è dal lato del modulo
const CARTA_Y = -0.85; // punta dei pin: la scheda poggia qui

const FORI = [
  [-2.53, -1.2],
  [2.53, -1.2],
  [-2.53, 1.2],
  [2.53, 1.2],
] as const;

const MODULO = { x: 1.775, w: 2.55, d: 1.8, h: 0.08 }; // sporge di 0,35 dal bordo corto
const SCHERMO = { x: 1.475, w: 1.75, d: 1.6, h: 0.23 };
const USB = { x: -W / 2 - 0.105, w: 0.75, h: 0.26, l: 0.56 };
const CHIP = { x: -1.3, z: -0.42, lato: 0.5 };
const REG = { x: -1.25, z: 0.45, w: 0.65, d: 0.35 };
const PULSANTI = [
  { x: -2.28, z: -0.82, nome: "EN" },
  { x: -2.28, z: 0.82, nome: "BOOT" },
];
const TANTALI = [
  { x: -0.55, z: 0.6, r: 0 },
  { x: -1.95, z: 0.25, r: Math.PI / 2 },
];
const TRANSISTOR = [
  { x: -0.6, z: -0.5 },
  { x: -0.2, z: -0.5 },
];
const LED_ROSSO = { x: 0.22, z: 0.6 };
const LED_BLU = { x: 0.22, z: -0.72 };
const PASSIVI: { x: number; z: number; r: number; cond: boolean }[] = [
  { x: -0.9, z: -0.3, r: Math.PI / 2, cond: true },
  { x: -0.9, z: -0.62, r: Math.PI / 2, cond: false },
  { x: -1.72, z: -0.72, r: 0, cond: true },
  { x: -1.3, z: -0.85, r: 0, cond: false },
  { x: -1.75, z: 0.62, r: Math.PI / 2, cond: true },
  { x: -0.1, z: 0.6, r: 0, cond: false },
  { x: -0.1, z: -0.75, r: 0, cond: false },
  { x: 0.33, z: -0.3, r: Math.PI / 2, cond: true },
  { x: 0.33, z: 0.22, r: Math.PI / 2, cond: true },
];

const NOMI_DIETRO = ["3V3", "EN", "VP", "VN", "D34", "D35", "D32", "D33", "D25", "D26", "D27", "D14", "D12", "D13", "GND", "SD2", "SD3", "CMD", "VIN"];
const NOMI_DAVANTI = ["D23", "D22", "TX0", "RX0", "D21", "D19", "D18", "D5", "TX2", "RX2", "D4", "D0", "D2", "D15", "SD1", "SD0", "CLK", "GND", "3V3"];

// La scheda sporge di più dal lato del modulo: la ricentriamo sul perno di rotazione.
const CENTRO_X = 0.12;
const POSA = { yaw: -0.42, pitch: 0 };

// Etichette tecniche: punto 3D (coordinate della scheda), verso della salita e sua ampiezza.
const CALLOUT: { testo: string; p: [number, number, number]; su: boolean; salita: number }[] = [
  { testo: "Wi-Fi + Bluetooth", p: [SCHERMO.x - 0.55, TOP + MODULO.h + SCHERMO.h + 0.01, -0.5], su: true, salita: 0.2 },
  { testo: "Antenna", p: [W / 2 + 0.03, TOP + MODULO.h + 0.01, -0.3], su: true, salita: 0.1 },
  { testo: "USB", p: [USB.x + 0.2, TOP + USB.h + 0.01, 0], su: true, salita: 0.13 },
  { testo: "38 pin GPIO", p: [pinX(14), -0.5, FILA_Z + 0.04], su: false, salita: 0.13 },
];
const SOGLIA_CALLOUT = 400;

const MONO = "ui-monospace, 'Cascadia Mono', SFMono-Regular, Menlo, Consolas, monospace";
const SANS = "ui-sans-serif, system-ui, 'Segoe UI', sans-serif";

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function tela(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
}

function grana(g: CanvasRenderingContext2D, w: number, h: number, n: number, alfa: number, seme: number) {
  const rand = mulberry32(seme);
  for (let i = 0; i < n; i++) {
    g.fillStyle = `rgba(255,255,255,${rand() * alfa})`;
    g.fillRect(rand() * w, rand() * h, 2, 2);
  }
}

function rettangoloArrotondato(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2 + r, -h / 2);
  s.lineTo(w / 2 - r, -h / 2);
  s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r);
  s.lineTo(w / 2, h / 2 - r);
  s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2);
  s.lineTo(-w / 2 + r, h / 2);
  s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r);
  s.lineTo(-w / 2, -h / 2 + r);
  s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2);
  return s;
}

function sagomaScheda() {
  const sagoma = rettangoloArrotondato(W, D, 0.14);
  for (const [x, z] of FORI) {
    const foro = new THREE.Path();
    // La sagoma vive nel piano XY e viene ruotata: y della sagoma = -z del mondo.
    foro.absarc(x, -z, 0.075, 0, Math.PI * 2, true);
    sagoma.holes.push(foro);
  }
  return sagoma;
}

// Faccia superiore del PCB: maschera nera, piste appena visibili, piazzole e serigrafia.
function disegnaScheda(anno: string) {
  const [c, g] = tela(TEX_W, TEX_H);
  const X = (x: number) => (x / W + 0.5) * TEX_W;
  const Z = (z: number) => (z / D + 0.5) * TEX_H;

  g.fillStyle = "#131416";
  g.fillRect(0, 0, TEX_W, TEX_H);
  grana(g, TEX_W, TEX_H, 16000, 0.03, 7);

  // Piste: solo un po' più chiare della maschera
  g.lineCap = "round";
  g.lineJoin = "round";
  g.strokeStyle = "#1f2226";
  const pista = (punti: [number, number][], spessore = 0.035) => {
    g.lineWidth = spessore * S;
    g.beginPath();
    punti.forEach(([x, z], i) => (i ? g.lineTo(X(x), Z(z)) : g.moveTo(X(x), Z(z))));
    g.stroke();
  };
  for (const lato of [-1, 1]) {
    for (let i = 0; i < 14; i++) {
      const x = pinX(i);
      if (i < 8) {
        pista([
          [x, lato * 1.19],
          [x, lato * 0.95],
        ]);
      } else {
        // Fascio verso il modulo: uscita, piega a 45°, tratto dritto
        const bus = 0.86 - (i - 8) * 0.05;
        pista([
          [x, lato * 1.19],
          [x, lato * 1.06],
          [x + 1.06 - bus, lato * bus],
          [0.47, lato * bus],
        ]);
      }
    }
  }
  pista([
    [-2.25, -0.04],
    [-1.95, -0.04],
    [-1.67, -0.32],
    [-1.55, -0.32],
  ]);
  pista([
    [-2.25, 0.04],
    [-1.93, 0.04],
    [-1.66, -0.23],
    [-1.55, -0.23],
  ]);
  pista([
    [-1.05, -0.36],
    [-0.96, -0.36],
    [-0.8, -0.2],
    [0.47, -0.2],
  ]);
  pista([
    [-1.05, -0.44],
    [-0.93, -0.44],
    [-0.75, -0.26],
    [0.47, -0.26],
  ]);
  pista(
    [
      [-1.1, 0.7],
      [-0.72, 0.7],
    ],
    0.09
  );

  // Via
  const rand = mulberry32(11);
  for (let i = 0; i < 16; i++) {
    const x = -2 + rand() * 2.4;
    const z = -0.85 + rand() * 1.7;
    g.fillStyle = "#2a2d32";
    g.beginPath();
    g.arc(X(x), Z(z), 0.035 * S, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = "#0b0c0d";
    g.beginPath();
    g.arc(X(x), Z(z), 0.014 * S, 0, Math.PI * 2);
    g.fill();
  }

  // Piazzole stagnate
  const rett = (x: number, z: number, w: number, d: number) => g.fillRect(X(x - w / 2), Z(z - d / 2), w * S, d * S);
  const disco = (x: number, z: number, r: number) => {
    g.beginPath();
    g.arc(X(x), Z(z), r * S, 0, Math.PI * 2);
    g.fill();
  };
  // Lungo l'asse del componente: due piazzole ai capi
  const coppia = (x: number, z: number, r: number, passo: number, lungo: number, largo: number) => {
    const inX = Math.abs(Math.cos(r)) > 0.5;
    for (const s of [-1, 1]) {
      if (inX) rett(x + s * passo, z, lungo, largo);
      else rett(x, z + s * passo, largo, lungo);
    }
  };
  g.fillStyle = "#b6b9bd";
  for (const lato of [-1, 1]) for (let i = 0; i < N_PIN; i++) disco(pinX(i), lato * FILA_Z, 0.088);
  for (const [x, z] of FORI) disco(x, z, 0.13);
  for (let k = 0; k < 6; k++) {
    const o = -0.2 + k * 0.08;
    for (const s of [-1, 1]) {
      rett(CHIP.x + o, CHIP.z + s * 0.27, 0.04, 0.07);
      rett(CHIP.x + s * 0.27, CHIP.z + o, 0.07, 0.04);
    }
  }
  for (const dx of [-0.23, 0, 0.23]) rett(REG.x + dx, REG.z - 0.28, 0.1, 0.2);
  rett(REG.x, REG.z + 0.27, 0.36, 0.24);
  for (const p of PULSANTI) for (const sx of [-1, 1]) for (const sz of [-1, 1]) rett(p.x + sx * 0.24, p.z + sz * 0.1, 0.1, 0.08);
  for (const t of TANTALI) coppia(t.x, t.z, t.r, 0.19, 0.1, 0.24);
  for (const q of TRANSISTOR) {
    rett(q.x - 0.095, q.z - 0.11, 0.06, 0.08);
    rett(q.x + 0.095, q.z - 0.11, 0.06, 0.08);
    rett(q.x, q.z + 0.11, 0.06, 0.08);
  }
  for (const p of [...PASSIVI, { ...LED_ROSSO, r: 0 }, { ...LED_BLU, r: 0 }]) coppia(p.x, p.z, p.r, 0.1, 0.07, 0.1);
  for (let k = 0; k < 5; k++) rett(-2.2, -0.13 + k * 0.065, 0.12, 0.035);
  for (const s of [-1, 1]) rett(-2.45, s * 0.43, 0.22, 0.1);
  // Piazzole dorate sotto i bordi del modulo
  g.fillStyle = "#c9a55a";
  for (let k = 0; k < 14; k++) for (const s of [-1, 1]) rett(0.62 + k * 0.127, s * 0.93, 0.07, 0.12);
  for (let k = 0; k < 10; k++) rett(0.47, -0.5715 + k * 0.127, 0.12, 0.07);

  // Serigrafia bianca: nomi dei pin (ruotati, come sulle schede vere)
  g.fillStyle = "rgba(242, 241, 236, 0.92)";
  g.font = `600 ${0.095 * S}px ${MONO}`;
  g.textBaseline = "middle";
  const nomePin = (testo: string, x: number, z: number, allinea: CanvasTextAlign) => {
    g.save();
    g.translate(X(x), Z(z));
    g.rotate(-Math.PI / 2);
    g.textAlign = allinea;
    g.fillText(testo, 0, 0);
    g.restore();
  };
  for (let i = 0; i < N_PIN; i++) {
    nomePin(NOMI_DIETRO[i], pinX(i), -FILA_Z + 0.13, "right");
    nomePin(NOMI_DAVANTI[i], pinX(i), FILA_Z - 0.13, "left");
  }

  // Nome della scheda e sigle
  g.textAlign = "left";
  g.textBaseline = "alphabetic";
  g.font = `700 ${0.17 * S}px ${SANS}`;
  g.fillText("INGEIMAKS", X(-0.75), Z(0.08));
  g.font = `500 ${0.075 * S}px ${MONO}`;
  g.fillStyle = "rgba(242, 241, 236, 0.7)";
  g.fillText(`ESP32 DEVKIT · REV ${anno}`, X(-0.745), Z(0.23));
  g.fillStyle = "rgba(242, 241, 236, 0.85)";
  g.font = `600 ${0.085 * S}px ${MONO}`;
  for (const p of PULSANTI) g.fillText(p.nome, X(p.x + 0.26), Z(p.z + 0.035));
  g.fillText("PWR", X(LED_ROSSO.x - 0.1), Z(LED_ROSSO.z - 0.1));
  g.fillText("D2", X(LED_BLU.x - 0.08), Z(LED_BLU.z + 0.17));

  return c;
}

// Basetta del modulo radio: antenna a serpentina sulla parte che sporge e piazzole sui bordi.
function disegnaModulo() {
  const w = 1024;
  const h = Math.round((w * MODULO.d) / MODULO.w);
  const s = w / MODULO.w;
  const [c, g] = tela(w, h);
  g.fillStyle = "#101113";
  g.fillRect(0, 0, w, h);
  g.fillStyle = "#16181b";
  g.fillRect(1.93 * s, 0, w - 1.93 * s, h);
  grana(g, w, h, 5000, 0.03, 3);

  g.strokeStyle = "#c69a58";
  g.lineWidth = 0.055 * s;
  g.lineCap = "square";
  g.lineJoin = "miter";
  g.beginPath();
  g.moveTo(1.78 * s, 0.2 * s);
  for (let k = 0; k < 8; k++) {
    const v = (0.2 + k * 0.2) * s;
    g.lineTo((k % 2 ? 2.43 : 2.0) * s, v);
    g.lineTo((k % 2 ? 2.0 : 2.43) * s, v);
  }
  g.moveTo(1.78 * s, 0.6 * s);
  g.lineTo(2.0 * s, 0.6 * s);
  g.stroke();

  g.fillStyle = "#c9a55a";
  for (let k = 0; k < 14; k++) {
    const u = (0.12 + k * 0.127) * s;
    g.fillRect(u - 0.035 * s, 0, 0.07 * s, 0.075 * s);
    g.fillRect(u - 0.035 * s, h - 0.075 * s, 0.07 * s, 0.075 * s);
  }
  for (let k = 0; k < 10; k++) g.fillRect(0, (0.3285 + k * 0.127 - 0.035) * s, 0.075 * s, 0.07 * s);
  return c;
}

// Faccia incisa di un componente: fondo sfumato, righe di testo a basso contrasto, tacca del pin 1.
function incisione(
  w: number,
  h: number,
  righe: { testo: string; px: number; peso: number; font: string }[],
  fondo: [string, string],
  inchiostro: string,
  satinato = false
) {
  const [c, g] = tela(w, h);
  const sfumatura = g.createLinearGradient(0, 0, w, h);
  sfumatura.addColorStop(0, fondo[0]);
  sfumatura.addColorStop(1, fondo[1]);
  g.fillStyle = sfumatura;
  g.fillRect(0, 0, w, h);
  if (satinato) {
    const rand = mulberry32(21);
    for (let i = 0; i < 900; i++) {
      g.fillStyle = rand() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.035)";
      g.fillRect(rand() * w, rand() * h, 60 + rand() * 220, 1);
    }
    g.strokeStyle = "rgba(0,0,0,0.14)";
    g.lineWidth = 3;
    g.strokeRect(16, 16, w - 32, h - 32);
  }
  g.fillStyle = inchiostro;
  g.textAlign = "center";
  g.textBaseline = "middle";
  const interlinea = righe.reduce((m, r) => Math.max(m, r.px), 0) * 0.72;
  let y = h / 2 - ((righe.length - 1) * interlinea) / 2;
  for (const r of righe) {
    g.font = `${r.peso} ${r.px}px ${r.font}`;
    g.fillText(r.testo, w / 2, y);
    y += interlinea;
  }
  g.beginPath();
  g.arc(w * 0.1, h * 0.11, w * 0.028, 0, Math.PI * 2);
  g.fillStyle = "rgba(0,0,0,0.28)";
  g.fill();
  return c;
}

// Ombra di contatto sulla carta: una penombra larga spostata dalla luce e una zona scura sotto la scheda.
const OMBRA = { w: 9, d: 6 };
function ombraDiContatto() {
  const [c, g] = tela(768, 512);
  const u = c.width / OMBRA.w;
  const LONTANO = 4000; // disegniamo fuori dal canvas: resta solo l'ombra sfumata
  const passata = (dx: number, dz: number, margine: number, sfocatura: number, alfa: number) => {
    g.shadowColor = `rgba(38, 27, 15, ${alfa})`;
    g.shadowBlur = sfocatura * u;
    g.shadowOffsetX = LONTANO + dx * u;
    g.shadowOffsetY = dz * u;
    g.fillStyle = "#000";
    const w = (W + 0.45 + margine) * u;
    const d = (D + margine) * u;
    g.fillRect(c.width / 2 - w / 2 - LONTANO, c.height / 2 - d / 2, w, d);
  };
  passata(0.35, -0.3, 0.2, 0.55, 0.3);
  passata(0.05, -0.05, -0.3, 0.22, 0.4);
  return c;
}

export default function Scheda3D({ etichetta, anno, callout = true, onErrore }: Scheda3DProps) {
  const contenitoreRef = React.useRef<HTMLDivElement>(null);
  const overlayRef = React.useRef<HTMLDivElement>(null);
  const onErroreRef = React.useRef(onErrore);
  const [errore, setErrore] = React.useState(false);

  React.useEffect(() => {
    onErroreRef.current = onErrore;
  }, [onErrore]);

  React.useEffect(() => {
    const contenitore = contenitoreRef.current;
    if (!contenitore) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      // WebGL non disponibile: niente scena, avvisiamo chi ci ospita.
      let annullato = false;
      queueMicrotask(() => {
        if (annullato) return;
        setErrore(true);
        onErroreRef.current?.();
      });
      return () => {
        annullato = true;
      };
    }
    // Sui telefoni la risoluzione massima è più bassa: stessa resa, meno carico sulla GPU.
    const maxDpr = window.matchMedia("(pointer: coarse)").matches ? 1.5 : 2;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    const canvas = renderer.domElement;
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", etichetta);
    // pan-y: sul telefono lo scorrimento verticale resta alla pagina, quello orizzontale ruota la scheda.
    Object.assign(canvas.style, { width: "100%", height: "100%", display: "block", cursor: "grab", touchAction: "pan-y" });
    contenitore.insertBefore(canvas, contenitore.firstChild);

    const fermo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const stanza = new RoomEnvironment();
    const envMap = pmrem.fromScene(stanza, 0.04).texture;
    stanza.dispose();
    scene.environment = envMap;
    scene.environmentIntensity = 0.9;

    // Luce calda da studio: chiave in alto a sinistra, schiarita fredda, rimbalzo della carta
    const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);
    scene.add(new THREE.HemisphereLight(0xfff6ea, 0xd9cdb8, 0.55));
    const chiave = new THREE.DirectionalLight(0xfff0dc, 2.4);
    chiave.position.set(-5, 9, 5);
    scene.add(chiave);
    const schiarita = new THREE.DirectionalLight(0xdfe8ff, 0.5);
    schiarita.position.set(6, 4, -3);
    scene.add(schiarita);

    const rig = new THREE.Group();
    rig.rotation.set(POSA.pitch, POSA.yaw, 0);
    scene.add(rig);
    const scheda = new THREE.Group();
    scheda.position.x = -CENTRO_X;
    rig.add(scheda);
    const anisotropia = renderer.capabilities.getMaxAnisotropy();
    const texture = (c: HTMLCanvasElement) => {
      const t = new THREE.CanvasTexture(c);
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = anisotropia;
      return t;
    };

    // Materiali condivisi
    const metallo = new THREE.MeshStandardMaterial({ color: 0xd2d5d9, roughness: 0.32, metalness: 1 });
    const stagno = new THREE.MeshStandardMaterial({ color: 0xc9ccd1, roughness: 0.28, metalness: 1 });
    const oro = new THREE.MeshStandardMaterial({ color: 0xd9b25f, roughness: 0.32, metalness: 1 });
    const plastica = new THREE.MeshStandardMaterial({ color: 0x17181b, roughness: 0.5 });
    const resina = new THREE.MeshStandardMaterial({ color: 0x1b1c1f, roughness: 0.6 });
    const scatola = (w: number, h: number, d: number, mat: THREE.Material | THREE.Material[]) =>
      new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    const metti = <O extends THREE.Object3D>(oggetto: O, x: number, y: number, z: number) => {
      oggetto.position.set(x, y, z);
      scheda.add(oggetto);
      return oggetto;
    };
    // Scatola con la sola faccia superiore disegnata
    const conFaccia = (w: number, h: number, d: number, lati: THREE.Material, sopra: THREE.Material) =>
      scatola(w, h, d, [lati, lati, sopra, lati, lati, lati]);

    // PCB: corpo in FR4 con bordo più chiaro + faccia superiore con maschera nera opaca
    const sagoma = sagomaScheda();
    const corpo = new THREE.Mesh(new THREE.ExtrudeGeometry(sagoma, { depth: T, bevelEnabled: false, curveSegments: 16 }), [
      new THREE.MeshStandardMaterial({ color: 0x121315, roughness: 0.7 }),
      new THREE.MeshStandardMaterial({ color: 0x4b4331, roughness: 0.85 }),
    ]);
    corpo.rotation.x = -Math.PI / 2;
    scheda.add(corpo);
    const texScheda = texture(disegnaScheda(anno));
    // Le UV della ShapeGeometry sono in unità della sagoma: le normalizziamo.
    texScheda.repeat.set(1 / W, 1 / D);
    texScheda.offset.set(0.5, 0.5);
    const sopra = new THREE.Mesh(
      new THREE.ShapeGeometry(sagoma, 16),
      new THREE.MeshPhysicalMaterial({
        map: texScheda,
        roughness: 0.62,
        metalness: 0.05,
        envMapIntensity: 0.5,
        clearcoat: 0.25,
        clearcoatRoughness: 0.5,
      })
    );
    sopra.rotation.x = -Math.PI / 2;
    sopra.position.y = TOP;
    scheda.add(sopra);

    // Ombra di contatto sulla carta (ruota insieme alla scheda)
    const ombra = new THREE.Mesh(
      new THREE.PlaneGeometry(OMBRA.w, OMBRA.d),
      new THREE.MeshBasicMaterial({ map: texture(ombraDiContatto()), transparent: true, depthWrite: false, toneMapped: false })
    );
    ombra.rotation.x = -Math.PI / 2;
    ombra.position.y = CARTA_Y - 0.004;
    rig.add(ombra);

    // Modulo radio: basetta nera che sporge, schermo satinato inciso
    const yModulo = TOP + MODULO.h;
    metti(
      conFaccia(
        MODULO.w,
        MODULO.h,
        MODULO.d,
        new THREE.MeshStandardMaterial({ color: 0x131416, roughness: 0.7 }),
        new THREE.MeshStandardMaterial({ map: texture(disegnaModulo()), roughness: 0.6, metalness: 0.1 })
      ),
      MODULO.x,
      TOP + MODULO.h / 2,
      0
    );
    const lamiera = new THREE.MeshStandardMaterial({ color: 0xc9ccd0, roughness: 0.4, metalness: 1 });
    metti(
      conFaccia(
        SCHERMO.w,
        SCHERMO.h,
        SCHERMO.d,
        lamiera,
        new THREE.MeshStandardMaterial({
          map: texture(
            incisione(
              700,
              640,
              [
                { testo: "ESP32", px: 150, peso: 700, font: SANS },
                { testo: "WiFi + BT", px: 56, peso: 500, font: MONO },
                { testo: `INGEIMAKS · ${anno}`, px: 44, peso: 500, font: MONO },
              ],
              ["#d6d9dd", "#bcc0c5"],
              "#7c828a",
              true
            )
          ),
          roughness: 0.4,
          metalness: 1,
        })
      ),
      SCHERMO.x,
      yModulo + SCHERMO.h / 2,
      0
    );

    // Pin header: base in plastica sotto la scheda, pin dorati passanti, saldature sopra
    const basi = new THREE.InstancedMesh(new THREE.BoxGeometry(0.244, 0.25, 0.25), plastica, N_PIN * 2);
    const yPunta = T + 0.09;
    const pin = new THREE.InstancedMesh(new THREE.BoxGeometry(0.064, yPunta - CARTA_Y, 0.064), oro, N_PIN * 2);
    const saldature = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.03, 0.088, 0.07, 14), stagno, N_PIN * 2);
    const m = new THREE.Matrix4();
    let n = 0;
    for (const lato of [-1, 1]) {
      for (let i = 0; i < N_PIN; i++) {
        const x = pinX(i);
        const z = lato * FILA_Z;
        basi.setMatrixAt(n, m.makeTranslation(x, -0.125, z));
        pin.setMatrixAt(n, m.makeTranslation(x, (yPunta + CARTA_Y) / 2, z));
        saldature.setMatrixAt(n, m.makeTranslation(x, TOP + 0.035, z));
        n++;
      }
    }
    scheda.add(basi, pin, saldature);

    // Micro-USB sul bordo corto opposto al modulo
    const guscio = new THREE.Mesh(
      new THREE.ExtrudeGeometry(rettangoloArrotondato(USB.w, USB.h, 0.06), { depth: USB.l, bevelEnabled: false, curveSegments: 8 }),
      metallo
    );
    guscio.rotation.y = Math.PI / 2;
    metti(guscio, USB.x, TOP + USB.h / 2, 0);
    metti(scatola(0.012, 0.14, 0.6, plastica), USB.x - 0.004, TOP + USB.h / 2, 0);
    for (const s of [-1, 1]) metti(scatola(0.2, 0.09, 0.08, metallo), -2.45, TOP + 0.045, s * 0.415);

    // Pulsanti EN e BOOT ai lati dell'USB
    for (const p of PULSANTI) {
      metti(scatola(0.42, 0.15, 0.32, metallo), p.x, TOP + 0.075, p.z);
      metti(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 24), plastica), p.x, TOP + 0.18, p.z);
    }

    // Integrato USB-seriale
    metti(
      conFaccia(
        CHIP.lato,
        0.085,
        CHIP.lato,
        resina,
        new THREE.MeshStandardMaterial({
          map: texture(
            incisione(
              256,
              256,
              [
                { testo: "CP2102", px: 46, peso: 600, font: MONO },
                { testo: "IMK-UART", px: 30, peso: 500, font: MONO },
              ],
              ["#1e2024", "#141518"],
              "#666c75"
            )
          ),
          roughness: 0.6,
        })
      ),
      CHIP.x,
      TOP + 0.0425,
      CHIP.z
    );

    // Regolatore a 3 piedini con aletta
    metti(scatola(REG.w, 0.16, REG.d, resina), REG.x, TOP + 0.08, REG.z);
    metti(scatola(0.3, 0.03, 0.2, stagno), REG.x, TOP + 0.05, REG.z + REG.d / 2 + 0.08);
    for (const dx of [-0.23, 0, 0.23]) metti(scatola(0.07, 0.03, 0.2, stagno), REG.x + dx, TOP + 0.03, REG.z - REG.d / 2 - 0.08);

    // Condensatori al tantalio
    const tantalio = new THREE.MeshStandardMaterial({ color: 0xc8901f, roughness: 0.55 });
    for (const t of TANTALI) {
      const gruppo = new THREE.Group();
      gruppo.add(scatola(0.35, 0.19, 0.28, tantalio));
      for (const s of [-1, 1]) {
        const capo = scatola(0.02, 0.12, 0.2, stagno);
        capo.position.set(s * 0.18, -0.03, 0);
        gruppo.add(capo);
      }
      gruppo.rotation.y = t.r;
      metti(gruppo, t.x, TOP + 0.095, t.z);
    }

    // Transistor SOT-23
    for (const q of TRANSISTOR) {
      metti(scatola(0.29, 0.1, 0.13, resina), q.x, TOP + 0.06, q.z);
      metti(scatola(0.05, 0.03, 0.07, stagno), q.x - 0.095, TOP + 0.015, q.z - 0.1);
      metti(scatola(0.05, 0.03, 0.07, stagno), q.x + 0.095, TOP + 0.015, q.z - 0.1);
      metti(scatola(0.05, 0.03, 0.07, stagno), q.x, TOP + 0.015, q.z + 0.1);
    }

    // LED: rosso di alimentazione sempre acceso, blu che lampeggia piano
    const corpoLed = new THREE.MeshStandardMaterial({ color: 0xe9e5da, roughness: 0.4 });
    const ledRosso = new THREE.MeshStandardMaterial({ color: 0xff3b2f, emissive: 0xff3b2f, emissiveIntensity: 2.2 });
    const ledBlu = new THREE.MeshStandardMaterial({ color: 0x2f7bff, emissive: 0x2f7bff, emissiveIntensity: 1.6 });
    for (const [led, mat] of [
      [LED_ROSSO, ledRosso],
      [LED_BLU, ledBlu],
    ] as const) {
      metti(scatola(0.16, 0.06, 0.08, corpoLed), led.x, TOP + 0.03, led.z);
      metti(scatola(0.09, 0.02, 0.07, mat), led.x, TOP + 0.068, led.z);
    }

    // Passivi SMD (0603) con i terminali stagnati
    const condensatore = new THREE.MeshStandardMaterial({ color: 0xa68f6a, roughness: 0.6 });
    const capi = [...PASSIVI, { ...LED_ROSSO, r: 0 }, { ...LED_BLU, r: 0 }];
    const terminali = new THREE.InstancedMesh(new THREE.BoxGeometry(0.045, 0.072, 0.1), stagno, capi.length * 2);
    const q = new THREE.Quaternion();
    const asseY = new THREE.Vector3(0, 1, 0);
    const uno = new THREE.Vector3(1, 1, 1);
    const sposta = new THREE.Vector3();
    capi.forEach((p, i) => {
      q.setFromAxisAngle(asseY, p.r);
      for (const s of [-1, 1]) {
        sposta.set(s * 0.095, 0, 0).applyQuaternion(q);
        m.compose(new THREE.Vector3(p.x + sposta.x, TOP + 0.036, p.z + sposta.z), q, uno);
        terminali.setMatrixAt(i * 2 + (s > 0 ? 1 : 0), m);
      }
    });
    scheda.add(terminali);
    for (const p of PASSIVI) {
      const parte = scatola(0.15, 0.07, 0.1, p.cond ? condensatore : resina);
      parte.rotation.y = p.r;
      metti(parte, p.x, TOP + 0.035, p.z);
    }

    // Interazione: inclinazione che segue il mouse e trascinamento per ruotare
    const puntatore = { x: 0, y: 0 };
    const onPuntatore = (e: PointerEvent) => {
      // Solo mouse: sul telefono la scheda non deve inclinarsi mentre si scorre la pagina.
      if (e.pointerType !== "mouse") return;
      puntatore.x = (e.clientX / window.innerWidth) * 2 - 1;
      puntatore.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onPuntatore, { passive: true });

    const trascina = { attivo: false, id: -1, x: 0, y: 0, yaw: 0, pitch: 0 };
    const onGiu = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      trascina.attivo = true;
      trascina.id = e.pointerId;
      trascina.x = e.clientX;
      trascina.y = e.clientY;
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // Cattura non riuscita: il trascinamento funziona comunque finché si resta sul canvas.
      }
      canvas.style.cursor = "grabbing";
      avvia();
    };
    const onMuovi = (e: PointerEvent) => {
      if (!trascina.attivo || e.pointerId !== trascina.id) return;
      trascina.yaw += ((e.clientX - trascina.x) / Math.max(1, contenitore.clientWidth)) * 3.2;
      trascina.pitch = THREE.MathUtils.clamp(
        trascina.pitch + ((e.clientY - trascina.y) / Math.max(1, contenitore.clientHeight)) * 2.2,
        -0.75,
        0.6
      );
      trascina.x = e.clientX;
      trascina.y = e.clientY;
    };
    const onSu = (e: PointerEvent) => {
      if (!trascina.attivo || e.pointerId !== trascina.id) return;
      trascina.attivo = false;
      canvas.style.cursor = "grab";
      // Riportiamo l'angolo fra -180° e 180°: il ritorno alla posa prende la strada più corta.
      const corto = Math.atan2(Math.sin(trascina.yaw), Math.cos(trascina.yaw));
      rig.rotation.y += corto - trascina.yaw;
      trascina.yaw = corto;
    };
    canvas.addEventListener("pointerdown", onGiu);
    canvas.addEventListener("pointermove", onMuovi);
    canvas.addEventListener("pointerup", onSu);
    canvas.addEventListener("pointercancel", onSu);

    // Inquadratura: proietta gli angoli dell'ingombro in tutte le inclinazioni a riposo
    // (mouse e oscillazione compresi) e allontana la camera finché restano nel margine scelto.
    const angoli: THREE.Vector3[] = [];
    for (const x of [-2.96, 2.96]) for (const y of [CARTA_Y, 0.5]) for (const z of [-D / 2 - 0.03, D / 2 + 0.03]) angoli.push(new THREE.Vector3(x, y, z));
    const inclinazioni = [POSA.yaw - 0.17, POSA.yaw + 0.17].flatMap((yaw) =>
      [POSA.pitch - 0.07, POSA.pitch + 0.07].map((pitch) => new THREE.Euler(pitch, yaw, 0))
    );
    const sonda = new THREE.Vector3();
    const piazzaCamera = (dist: number) => {
      camera.position.set(0, dist * 0.78, dist * 0.63);
      camera.lookAt(0, -0.15, 0);
      camera.updateMatrixWorld();
    };
    const ingombro = () => {
      let max = 0;
      for (const e of inclinazioni)
        for (const a of angoli) {
          sonda.copy(a).applyEuler(e).project(camera);
          max = Math.max(max, Math.abs(sonda.x), Math.abs(sonda.y));
        }
      return max;
    };

    // Callout: elementi dell'overlay e stato per etichetta
    const overlay = overlayRef.current;
    const linee = overlay ? Array.from(overlay.querySelectorAll<SVGPolylineElement>("polyline")) : [];
    const anelli = overlay ? Array.from(overlay.querySelectorAll<SVGCircleElement>("circle")) : [];
    const testi = overlay ? Array.from(overlay.querySelectorAll<HTMLSpanElement>("span")) : [];
    const stato = CALLOUT.map(() => ({ verso: 0, larghezza: 0, nascosto: false, ultimo: "" }));
    let altezzaTesto = 11;
    let calloutVisibili = false;
    let larghezza = 0;
    let altezza = 0;
    let fotogramma = 0;
    const punto = new THREE.Vector3();
    const direzione = new THREE.Vector3();
    const raggio = new THREE.Raycaster();

    const misuraTesti = () => {
      testi.forEach((t, i) => {
        stato[i].larghezza = t.offsetWidth;
        altezzaTesto = t.offsetHeight || altezzaTesto;
      });
    };

    const aggiornaCallout = () => {
      if (!overlay || !calloutVisibili) return;
      const controllaOcclusione = fotogramma++ % 4 === 0;
      const bordo = 10;
      const stacco = 7;
      CALLOUT.forEach((c, i) => {
        const s = stato[i];
        punto.set(c.p[0], c.p[1], c.p[2]);
        scheda.localToWorld(punto);

        // Punto nascosto dietro la scheda: il callout si attenua
        if (controllaOcclusione) {
          direzione.copy(punto).sub(camera.position);
          const distanza = direzione.length();
          raggio.set(camera.position, direzione.normalize());
          raggio.far = distanza - 0.05;
          const nascosto = raggio.intersectObject(scheda, true).length > 0;
          if (nascosto !== s.nascosto) {
            s.nascosto = nascosto;
            const opacita = nascosto ? "0.18" : "1";
            (linee[i].parentNode as SVGGElement).style.opacity = opacita;
            testi[i].style.opacity = opacita;
          }
        }

        punto.project(camera);
        const px = (punto.x * 0.5 + 0.5) * larghezza;
        const py = (-punto.y * 0.5 + 0.5) * altezza;

        // Il testo va verso l'esterno: a sinistra del centro verso sinistra, a destra verso destra.
        const lato = px - larghezza / 2;
        if (!s.verso || Math.abs(lato) > larghezza * 0.05) s.verso = lato < 0 ? -1 : 1;
        const verso = s.verso;

        // Linea a gomito: tratto obliquo, poi tratto orizzontale accorciato se il testo non ci sta.
        const salita = THREE.MathUtils.clamp(c.salita * altezza, 30, 150);
        const gy = THREE.MathUtils.clamp(py + (c.su ? -salita : salita), bordo + altezzaTesto / 2, altezza - bordo - altezzaTesto / 2);
        // Si lavora in "distanza verso l'esterno" dal punto, così destra e sinistra usano gli stessi conti.
        const spazio = (verso > 0 ? larghezza - px : px) - bordo - stacco - s.larghezza;
        const fine = Math.min(salita * 0.7 + THREE.MathUtils.clamp(larghezza * 0.07, 24, 64), spazio);
        // Se lo spazio è poco si accorcia prima l'obliquo, tenendo un minimo di tratto orizzontale.
        const gomito = Math.min(salita * 0.7, Math.max(fine - 14, Math.min(6, fine)));
        const gx = px + verso * gomito;
        const fx = px + verso * fine;
        // La linea parte dal bordo dell'anellino
        const lung = Math.hypot(gx - px, gy - py) || 1;
        const ax = px + ((gx - px) / lung) * 4.5;
        const ay = py + ((gy - py) / lung) * 4.5;
        const yLinea = Math.round(gy) + 0.5;
        const tx = verso > 0 ? fx + stacco : fx - stacco - s.larghezza;
        const firma = `${ax.toFixed(1)},${ay.toFixed(1)} ${gx.toFixed(1)},${yLinea} ${fx.toFixed(1)},${yLinea}`;
        if (firma === s.ultimo) return;
        s.ultimo = firma;
        linee[i].setAttribute("points", firma);
        anelli[i].setAttribute("cx", px.toFixed(1));
        anelli[i].setAttribute("cy", py.toFixed(1));
        testi[i].style.transform = `translate(${Math.round(tx)}px, ${Math.round(yLinea - altezzaTesto / 2)}px)`;
      });
    };

    let mostrati = false;
    const disegna = () => {
      if (!larghezza) return; // contenitore ancora senza misure
      renderer.render(scene, camera);
      aggiornaCallout();
      // Primo frame pronto: i callout compaiono in dissolvenza.
      if (!mostrati) {
        mostrati = true;
        if (overlay) overlay.style.opacity = "1";
      }
    };

    let inCorso = false;
    const ridimensiona = () => {
      const w = contenitore.clientWidth;
      const h = contenitore.clientHeight;
      if (!w || !h) return;
      larghezza = w;
      altezza = h;
      calloutVisibili = !!overlay && w >= SOGLIA_CALLOUT;
      if (overlay) overlay.style.visibility = calloutVisibili ? "visible" : "hidden";
      misuraTesti();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxDpr));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      // Con i callout lasciamo un po' più di margine attorno alla scheda.
      const margine = calloutVisibili ? 0.84 : 0.93;
      let dist = 14;
      for (let i = 0; i < 5; i++) {
        piazzaCamera(dist);
        dist *= ingombro() / margine;
      }
      piazzaCamera(dist);
      if (!inCorso) disegna();
    };
    window.addEventListener("resize", ridimensiona);

    const aggiorna = (t: number, dt: number) => {
      // Rilasciata la scheda, la rotazione data col trascinamento si scarica piano verso la posa.
      if (!trascina.attivo && !fermo) {
        const k = 1 - Math.exp(-dt * 2.6);
        trascina.yaw -= trascina.yaw * k;
        trascina.pitch -= trascina.pitch * k;
      }
      const quiete = fermo ? 0 : 1;
      const mouse = fermo || trascina.attivo ? 0 : 1;
      const yaw = POSA.yaw + trascina.yaw + quiete * Math.sin(t * 0.4) * 0.06 + mouse * puntatore.x * 0.1;
      const pitch = POSA.pitch + trascina.pitch + quiete * Math.sin(t * 0.31) * 0.012 + mouse * puntatore.y * 0.05;
      if (fermo) {
        rig.rotation.y = yaw;
        rig.rotation.x = pitch;
      } else {
        const k = 1 - Math.exp(-dt * (trascina.attivo ? 18 : 5));
        rig.rotation.y += (yaw - rig.rotation.y) * k;
        rig.rotation.x += (pitch - rig.rotation.x) * k;
        ledBlu.emissiveIntensity = 0.15 + 2.4 * Math.pow(0.5 + 0.5 * Math.sin(t * 1.7), 2);
      }
    };

    let raf = 0;
    let visibile = true;
    let contestoPerso = false;
    let ultimo = 0;
    // Con "riduci movimento" la scena resta ferma in posa: gira solo mentre la si trascina.
    const deveGirare = () => visibile && !document.hidden && !contestoPerso && (!fermo || trascina.attivo);
    const ciclo = (ora: number) => {
      const t = ora / 1000;
      const dt = ultimo ? Math.min(0.05, t - ultimo) : 0.016;
      ultimo = t;
      aggiorna(t, dt);
      disegna();
      if (deveGirare()) raf = requestAnimationFrame(ciclo);
      else inCorso = false;
    };
    function avvia() {
      if (inCorso || !deveGirare()) return;
      inCorso = true;
      ultimo = 0;
      raf = requestAnimationFrame(ciclo);
    }
    const ferma = () => {
      inCorso = false;
      cancelAnimationFrame(raf);
    };

    const ro = new ResizeObserver(ridimensiona);
    ro.observe(contenitore);
    ridimensiona();
    // Il carattere delle etichette può arrivare dopo: rimisuriamo i testi.
    let smontato = false;
    document.fonts?.ready.then(() => {
      if (smontato) return;
      misuraTesti();
      if (!inCorso) disegna();
    });

    const io = new IntersectionObserver(([voce]) => {
      visibile = voce.isIntersecting;
      if (visibile) avvia();
      else ferma();
    });
    io.observe(contenitore);
    const onVisibilita = () => (document.hidden ? ferma() : avvia());
    document.addEventListener("visibilitychange", onVisibilita);
    // Se il telefono revoca il contesto WebGL fermiamo il ciclo invece di lasciare un canvas nero animato.
    const onContestoPerso = (e: Event) => {
      e.preventDefault();
      contestoPerso = true;
      ferma();
    };
    const onContestoTornato = () => {
      contestoPerso = false;
      disegna();
      avvia();
    };
    canvas.addEventListener("webglcontextlost", onContestoPerso);
    canvas.addEventListener("webglcontextrestored", onContestoTornato);
    avvia();

    return () => {
      smontato = true;
      ferma();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibilita);
      canvas.removeEventListener("webglcontextlost", onContestoPerso);
      canvas.removeEventListener("webglcontextrestored", onContestoTornato);
      canvas.removeEventListener("pointerdown", onGiu);
      canvas.removeEventListener("pointermove", onMuovi);
      canvas.removeEventListener("pointerup", onSu);
      canvas.removeEventListener("pointercancel", onSu);
      window.removeEventListener("pointermove", onPuntatore);
      window.removeEventListener("resize", ridimensiona);
      if (overlay) overlay.style.opacity = "0";
      scene.traverse((oggetto) => {
        const mesh = oggetto as THREE.Mesh;
        mesh.geometry?.dispose();
        const materiali = Array.isArray(mesh.material) ? mesh.material : mesh.material ? [mesh.material] : [];
        materiali.forEach((mat) => {
          (mat as THREE.MeshStandardMaterial).map?.dispose();
          mat.dispose();
        });
      });
      envMap.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, [etichetta, anno, callout]);

  if (errore) return null;

  return (
    <div ref={contenitoreRef} style={{ position: "absolute", inset: 0 }}>
      {callout && (
        <div
          ref={overlayRef}
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            overflow: "hidden",
            pointerEvents: "none",
            opacity: 0,
            visibility: "hidden",
            transition: "opacity 0.7s ease 0.15s",
          }}
        >
          <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
            {CALLOUT.map((c) => (
              <g key={c.testo} style={{ transition: "opacity 0.3s ease" }}>
                <polyline fill="none" stroke="var(--ink, #14171a)" strokeOpacity={0.55} strokeWidth={1} />
                <circle r={3.5} fill="none" stroke="var(--accent, #e0452f)" strokeWidth={1.5} />
              </g>
            ))}
          </svg>
          {CALLOUT.map((c) => (
            <span
              key={c.testo}
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                whiteSpace: "nowrap",
                fontFamily: "var(--font-mono)",
                fontSize: 11,
                lineHeight: 1,
                textTransform: "uppercase",
                letterSpacing: "0.12em",
                color: "var(--ink, #14171a)",
                transition: "opacity 0.3s ease",
                willChange: "transform",
              }}
            >
              {c.testo}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
