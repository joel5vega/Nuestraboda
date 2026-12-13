// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURACIÓN DE LA INVITACIÓN
// Único archivo (junto a theme.ts y src/assets) que cambia entre invitaciones.
// ─────────────────────────────────────────────────────────────────────────────
import heroImage   from "../assets/jiwasa.jpeg";
import venueImage  from "../assets/frontis-jiwasa.png";
import storyImage  from "../assets/together.jpeg";
import hug         from "../assets/hug.jpeg";
import together    from "../assets/together.jpeg";
import hands       from "../assets/hands.jpeg";
import blueandwhite from "../assets/blueandwhite.jpeg";

import fondoFloral from "../assets/fondo-floral.jpeg";
import { site } from "./site.config";

export const invitation = {
  site,

  // ── Pareja / anfitriones ──────────────────────────────────────────────────
  couple: {
    first:  "David",
    second: "Leyda",
     initials: "D & L",  
    tagline: "Una nueva historia comienza",
    splashButton: "Abrir invitación",
  },
   splash: {
    useBackgroundImage: true,   // usa la 1.ª imagen de background.images como fondo
    palette: {
      bg: "#F5F4EF",            // fondo de pantalla (si no hay imagen)
      bgGlow: "rgba(255,255,255,0.55)",
      paper: "#FBFAF6",         // tarjeta
      paperEdge: "#EFE9E2",
      dustyBlue: "#A9B8A2",     // líneas y esquinas (decorativo)
      dustyBlueDeep: "#3F4C37", // iniciales del sobre        (6.6:1)
      dustyRose: "#8A4F4A",     // símbolo &                  (6.1:1)
      dustyRoseSoft: "#E8C4BC", // estrellas
      frenchBlue: "#3F5A35",    // botón al pasar el cursor   (7.4:1 con texto claro)
      navy: "#26301F",          // texto del botón
      ink: "#26301F",           // nombres                    (13:1)
      muted: "#55604F",         // fecha y lugar              (6.3:1)
      champagne: "#A58B4E",     // ornamento dorado (decorativo)
      envelope: "#EBD7D0",      // sobre (rosa empolvado)
      envelopeDeep: "#D9BEB6",  // solapa del sobre
      mist: "#EDEFEC",
    },
  },

  // ── Fondo de toda la página (se desplaza con el scroll) ───────────────────
  // La imagen se repite hacia abajo; con mirror:true cada repetición se refleja
  // verticalmente, así el empalme entre una y otra es invisible.
  background: {
    images: [fondoFloral] as string[],   // 1 o varias imágenes verticales (se alternan)
    mirror: true,                        // refleja cada repetición (empalme invisible)
    scale: 1.15,                         // 1 = ancho de pantalla · >1 = más grande, menos repeticiones
    maxWidth: 820,                       // ancho máximo (px) en pantallas grandes
    base: "#F5F4EF",                     // color del borde de la imagen (rellena los lados)

    // Respaldo vectorial: solo se usa si "images" está vacío
    washes: ["rgba(168,191,160,0.40)", "rgba(205,218,193,0.60)", "rgba(138,160,126,0.22)"],
    leaf: "#7E9A6E", leafLight: "#A8BFA0", stem: "#6F8761", sprigs: true,

    petals: ["#E8C4BC", "#F2D8D2", "#C9D3C2", "#B9A97A", "#DDBFB8", "#A8BFA0"],  // pétalos que caen
  },

  // ── Fecha (ISO local) y textos derivados ──────────────────────────────────
  date: {
    iso: "2027-01-16T13:00:00",
    long:  "16 de enero de 2027",
    upper: "16 DE ENERO, 2027",
    short: "16 · 01 · 2027",
    time:  "1:00 PM",
    rsvpDeadline: "9 de Enero, 2027",
    hideRsvpAfterEvent: true,                        // oculta RSVP y galería tras la fecha
  },

  // ── Lugar ─────────────────────────────────────────────────────────────────
  venue: {
    name: "Jiwasa",
    label: "Ceremonia & Recepción",
    shortLocation: "JIWASA · ACHOCALLA",
    address: "Carretera El Alto - Mallasilla, Achocalla",
    mapQuery: "Jiwasa Centro de Eventos, Achocalla, La Paz, Bolivia",
    mapLink: "https://maps.app.goo.gl/1fCM2CS4UvyX2B4y8?g_st=iw",
    note: "Les pedimos llegar 15 minutos antes para comenzar puntualmente este momento tan especial.",
    heading: "Acompáñanos en este día especial",
  },

  // ── Imágenes ──────────────────────────────────────────────────────────────
  images: {
    hero: heroImage,
    venue: venueImage,
    story: storyImage,
    gallery: [
      { src: hug,           alt: "Los anillos",             size: "tall"   },
      { src: together,      alt: "Juntos para siempre",     size: "normal" },
      { src: hands,         alt: "Ceremonia al aire libre", size: "normal" },
      { src: blueandwhite,  alt: "Decoración de mesa",      size: "tall"   },
    ] as { src: string; alt: string; size: "tall" | "normal" }[],
  },
    gift: {
    label: "Regalos",
    lines: [
      "El mejor regalo es su presencia en nuestro gran día.",
      "Pero si desean hacernos un obsequio, pueden hacerlo mediante este código QR.",
    ],
    qr: "assets/qr-regalo.jpeg",       // archivo en public/assets/
    qrAlt: "Código QR para regalo",
    note: "Escanea el código",         // "" para ocultarlo
  },
  dressCode: {
    title: "Código de vestimenta",
    style: "Jardín",
    paletteTitle: "Paleta de colores",
    paletteName: "Verde olivo y arena",
    colors: [
      { color: "#556B2F", label: "Olivo oscuro" },
      { color: "#708238", label: "Verde olivo"  },
      { color: "#A3AD7C", label: "Olivo claro"  },
      { color: "#D9C8A2", label: "Arena"        },
      { color: "#EDE3CC", label: "Arena clara"  },
    ],
  },
  // ── Programa (icon = clave de scheduleIcons en Schedule.tsx) ──────────────
  schedule: [
    { time: "1:00 PM", event: "Ceremonia", icon: "ring"  },
    // { time: "3:00 PM",  event: "Sesión de fotos",      icon: "music" },
    { time: "4:00 PM",  event: "Recepción",   icon: "book"  },
    { time: "5:00 PM",  event: "Vals",   icon: "music"  },
    { time: "7:00 PM",  event: "Cena",      icon: "food"  },
    { time: "8:00 PM",  event: "Torta",     icon: "cake"  },
    { time: "9:00 PM",  event: "Despedida", icon: "car"   },
  ] as { time: string; event: string; icon: "ring"|"music"|"book"|"food"|"cake"|"car" }[],

  // ── Historia ──────────────────────────────────────────────────────────────
  story: {
    quote: ["Las muchas aguas", "no podrán apagar el amor", "Cantares 8:7"],
    milestones: [
      { year: "2017",     title: "El Comienzo de la Aventura", desc: "Dos almas opuestas se encontraron… y todo cambió.",                icon: "✦"  },
      { year: "2019",     title: "Un Propósito Compartido",    desc: "Servir juntos reveló lo que el corazón ya sabía.",                 icon: "🔥" },
      { year: "2025",     title: "Reencuentro en Perú",        desc: "Perú fue testigo de un reencuentro que el cielo ya tenía escrito.", icon: "🗺️" },
      { year: "2026",     title: "La Noche del Gran Sí",       desc: "Bajo la lluvia, un «sí» que reescribió nuestro destino.",          icon: "💍" },
      { year: "Enero 16", title: "Nuestro Pacto en Cristo",    desc: "Hoy, ante Cristo y ante ustedes, nuestra historia se vuelve una.", icon: "✝️" },
    ],
  },

  // ── Versículo / cierre ────────────────────────────────────────────────────
  footer: {
    verse: [
      "Las muchas aguas",
      "no podrán apagar el amor,",
    ],
    verseRef: "— Cantares 8:7",
    credit: { label: "Joel", url: "https://joel5vega.github.io" },
  },

  // ── RSVP (Google Apps Script propio de cada invitación) ───────────────────
  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbwPRR8OShetBXmXNtqgkgFnOveNJv550ib7NhkW_DL42m5uhcVDXWtaC2oJF1dHkbstQw/exec",
    successMessage: "Tu asistencia ha sido confirmada. ¡Nos vemos el 16 de enero  para celebrar juntos!",
  },

  // ── Música (archivo en /public/assets) ────────────────────────────────────
  music: {
    file: "assets/dandelion.mp3",
    playlistUrl: "https://open.spotify.com/playlist/",
  },

  // ── Navegación ────────────────────────────────────────────────────────────
  nav: [
    { label: "Inicio",   href: "#hero"     },
    { label: "Evento",   href: "#event"    },
    { label: "Programa", href: "#schedule" },
    { label: "Galería",  href: "#gallery"  },
    { label: "RSVP",     href: "#rsvp"     },
  ],
} as const;

export type Invitation = typeof invitation;
