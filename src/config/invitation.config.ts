// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURACIÓN DE LA INVITACIÓN
// Único archivo (junto a theme.ts y src/assets) que cambia entre invitaciones.
// ─────────────────────────────────────────────────────────────────────────────
import heroImage   from "../assets/jiwasa.png";
import venueImage  from "../assets/frontis-jiwasa.png";
import storyImage  from "../assets/together.jpeg";
import hug         from "../assets/hug.jpeg";
import together    from "../assets/together.jpeg";
import hands       from "../assets/hands.jpg";
import blueandwhite from "../assets/blueandwhite.jpg";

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
  palette: {
    bg: "#35402E",            // fondo de pantalla (verde bosque oscuro del sobre en sombra)
    bgGlow: "rgba(170,182,155,0.20)",
    paper: "#FAF7F0",         // tarjeta (crema de la invitación)
    paperEdge: "#E9E2D6",
    dustyBlue: "#9AA78E",     // líneas y esquinas (salvia de las hojas)
    dustyBlueDeep: "#5F6B52", // iniciales del sobre (salvia oscuro)
    dustyRose: "#7A8A6A",     // símbolo & (salvia medio, antes era rosado)
    dustyRoseSoft: "#C2CDB4", // estrellas (salvia muy claro)
    frenchBlue: "#6F7D5E",    // botón (hover) (verde salvia botón)
    navy: "#2B3326",          // texto del botón
    ink: "#232D1E",           // nombres (verde casi negro de OLIVIA / JAMES)
    muted: "#7C8670",         // fecha y lugar
    champagne: "#B3A985",     // ornamento y estrellas (tallo dorado-verdoso del eucalipto)
    envelope: "#8D9A80",      // sobre (verde salvia, como el de la imagen)
    envelopeDeep: "#76836A",  // solapa del sobre
    mist: "#E8E3D8",
  },
},
  // ── Fecha (ISO local) y textos derivados ──────────────────────────────────
  date: {
    iso: "2027-01-16T13:00:00",
    long:  "16 de enero de 2027",
    upper: "16 DE ENERO, 2027",
    short: "16 · 01 · 2027",
    time:  "13:00 PM",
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

  // ── Programa (icon = clave de scheduleIcons en Schedule.tsx) ──────────────
  schedule: [
    { time: "1:00 PM", event: "Ceremonia", icon: "ring"  },
    { time: "3:00 PM",  event: "Sesión de fotos",      icon: "music" },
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
