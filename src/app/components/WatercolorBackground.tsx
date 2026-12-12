import { useEffect, useRef, useState } from "react";
import { invitation } from "../../config/invitation.config";

// ─────────────────────────────────────────────────────────────────────────────
// Fondo de la página. Se coloca DENTRO de un contenedor `position: relative`
// y ocupa todo su alto, de modo que se desplaza junto con el contenido.
//
//  · Con invitation.background.images → las imágenes se apilan hacia abajo.
//    Con mirror:true cada repetición se refleja verticalmente (el borde de una
//    coincide con el de la siguiente → empalme invisible).
//  · Sin imágenes → respaldo vectorial fijo (acuarela CSS + ramas SVG).
// ─────────────────────────────────────────────────────────────────────────────

type SprigProps = { leaf: string; leafLight: string; stem: string };

// Rama de eucalipto: un tallo curvo y hojas ovaladas alternadas.
// Cada hoja = [posición en el tallo (0‑1), lado (±1), tamaño, rotación extra].
const LEAVES: [number, 1 | -1, number, number][] = [
  [0.10, -1, 46, 0], [0.16,  1, 40, 0], [0.28, -1, 52, 6], [0.34,  1, 46, -4],
  [0.47, -1, 56, 0], [0.53,  1, 50, 4], [0.66, -1, 52, -6], [0.72,  1, 44, 0],
  [0.84, -1, 40, 4], [0.90,  1, 34, 0], [1.00,  0, 30, 0],
];

function Sprig({ leaf, leafLight, stem }: SprigProps) {
  // tallo: curva cúbica de (20,300) a (130,20); se evalúa para ubicar las hojas
  const P = [[20, 300], [10, 190], [60, 100], [130, 20]];
  const at = (t: number) => {
    const u = 1 - t;
    const x = u*u*u*P[0][0] + 3*u*u*t*P[1][0] + 3*u*t*t*P[2][0] + t*t*t*P[3][0];
    const y = u*u*u*P[0][1] + 3*u*u*t*P[1][1] + 3*u*t*t*P[2][1] + t*t*t*P[3][1];
    const dx = 3*u*u*(P[1][0]-P[0][0]) + 6*u*t*(P[2][0]-P[1][0]) + 3*t*t*(P[3][0]-P[2][0]);
    const dy = 3*u*u*(P[1][1]-P[0][1]) + 6*u*t*(P[2][1]-P[1][1]) + 3*t*t*(P[3][1]-P[2][1]);
    return { x, y, angle: (Math.atan2(dy, dx) * 180) / Math.PI };
  };
  return (
    <svg viewBox="0 0 200 320" width="100%" height="100%" aria-hidden>
      <path d="M20,300 C10,190 60,100 130,20" fill="none" stroke={stem} strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />
      {LEAVES.map(([t, side, size, rot], i) => {
        const { x, y, angle } = at(t);
        const a = angle + (side === 0 ? 0 : side * 62) + rot;
        const w = size * 0.5;
        return (
          <g key={i} transform={`translate(${x} ${y}) rotate(${a})`}>
            {/* hoja: óvalo con punta suave */}
            <path d={`M0,0 C${size*0.25},${-w} ${size*0.8},${-w} ${size},0 C${size*0.8},${w} ${size*0.25},${w} 0,0 Z`}
                  fill={i % 2 ? leaf : leafLight} opacity={i % 2 ? 0.55 : 0.7} />
            <path d={`M2,0 L${size*0.92},0`} stroke={stem} strokeWidth="0.7" opacity="0.45" />
          </g>
        );
      })}
    </svg>
  );
}


// Proporción alto/ancho de cada imagen (se calcula al cargarla)
function useRatios(srcs: string[]) {
  const [ratios, setRatios] = useState<number[]>(() => srcs.map(() => 16 / 9));
  useEffect(() => {
    srcs.forEach((src, i) => {
      const img = new Image();
      img.onload = () =>
        setRatios((r) => { const n = [...r]; n[i] = img.naturalHeight / img.naturalWidth; return n; });
      img.src = src;
    });
  }, [srcs.join("|")]);
  return ratios;
}

// ── Modo imagen: baldosas que se desplazan con la página ─────────────────────
function ScrollingTiles() {
  const bg = invitation.background;
  const hostRef = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const ratios = useRatios(bg.images);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const read = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const tileW = Math.round(Math.min(box.w * bg.scale, bg.maxWidth * bg.scale));
  const fade = tileW < box.w + 1;   // en pantallas anchas, difumina los lados

  // Secuencia: [A, A reflejada, B, B reflejada, …] hasta cubrir todo el alto
  const tiles: { src: string; h: number; flip: boolean }[] = [];
  if (box.h > 0 && tileW > 0) {
    let y = 0, k = 0;
    while (y < box.h && k < 60) {
      const i = Math.floor(k / (bg.mirror ? 2 : 1)) % bg.images.length;
      const flip = bg.mirror && k % 2 === 1;
      const h = Math.round(tileW * ratios[i]);
      tiles.push({ src: bg.images[i], h, flip });
      y += h; k++;
    }
  }

  return (
    <div ref={hostRef} aria-hidden style={{
      position: "absolute", inset: 0, zIndex: 0, overflow: "hidden",
      pointerEvents: "none", background: bg.base,
    }}>
      {tiles.map((tl, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "center", height: tl.h, marginTop: i ? -1 : 0 }}>
          <img
            src={tl.src} alt="" draggable={false} decoding="async"
            style={{
              display: "block", width: tileW, height: tl.h, maxWidth: "none",
              transform: tl.flip ? "scaleY(-1)" : undefined,
              WebkitMaskImage: fade ? "linear-gradient(to right, transparent 0, #000 14%, #000 86%, transparent 100%)" : undefined,
              maskImage:       fade ? "linear-gradient(to right, transparent 0, #000 14%, #000 86%, transparent 100%)" : undefined,
            }}
          />
        </div>
      ))}
    </div>
  );
}

// ── Modo vector (respaldo): fijo detrás de todo ──────────────────────────────
function VectorFixed() {
  const bg = invitation.background;
  const [w1, w2, w3] = bg.washes;
  const washes = [
    `radial-gradient(ellipse 70% 45% at 15% 8%,  ${w1} 0%, transparent 70%)`,
    `radial-gradient(ellipse 60% 50% at 95% 40%, ${w2} 0%, transparent 72%)`,
    `radial-gradient(ellipse 80% 45% at 30% 95%, ${w1} 0%, transparent 70%)`,
    `radial-gradient(ellipse 45% 30% at 70% 78%, ${w3} 0%, transparent 70%)`,
  ].join(",");
  const sprig = { leaf: bg.leaf, leafLight: bg.leafLight, stem: bg.stem };
  return (
    <div aria-hidden style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", background: bg.base, backgroundImage: washes }}>
      {bg.sprigs && (
        <>
          <div style={{ position: "absolute", top: "-2%", left: "-4%", width: "clamp(110px, 24vw, 320px)", opacity: 0.75 }}><Sprig {...sprig} /></div>
          <div style={{ position: "absolute", bottom: "-2%", right: "-4%", width: "clamp(110px, 24vw, 320px)", opacity: 0.75, transform: "rotate(180deg)" }}><Sprig {...sprig} /></div>
        </>
      )}
    </div>
  );
}

export function WatercolorBackground() {
  return invitation.background.images.length > 0 ? <ScrollingTiles /> : <VectorFixed />;
}
