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
    first:  "Joel Pablo",
    second: "Betania",
    tagline: "Una nueva historia comienza",
    splashButton: "Abrir invitación",
  },

  // ── Fecha (ISO local) y textos derivados ──────────────────────────────────
  date: {
    iso: "2026-08-01T12:00:00",
    long:  "1 de agosto de 2026",
    upper: "1 DE AGOSTO, 2026",
    short: "01 · 08 · 2026",
    time:  "12:00 PM",
    rsvpDeadline: "30 de Julio, 2026",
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
    { time: "12:00 PM", event: "Ceremonia", icon: "ring"  },
    { time: "3:00 PM",  event: "Vals",      icon: "music" },
    { time: "5:00 PM",  event: "Palabra",   icon: "book"  },
    { time: "7:00 PM",  event: "Cena",      icon: "food"  },
    { time: "8:00 PM",  event: "Torta",     icon: "cake"  },
    { time: "8:30 PM",  event: "Despedida", icon: "car"   },
  ] as { time: string; event: string; icon: "ring"|"music"|"book"|"food"|"cake"|"car" }[],

  // ── Historia ──────────────────────────────────────────────────────────────
  story: {
    quote: ["Siguiendo la verdad en amor", "crezcamos en Cristo.", "Efesios 4:15"],
    milestones: [
      { year: "2017",     title: "El Comienzo de la Aventura", desc: "Dos almas opuestas se encontraron… y todo cambió.",                icon: "✦"  },
      { year: "2019",     title: "Un Propósito Compartido",    desc: "Servir juntos reveló lo que el corazón ya sabía.",                 icon: "🔥" },
      { year: "2025",     title: "Reencuentro en Perú",        desc: "Perú fue testigo de un reencuentro que el cielo ya tenía escrito.", icon: "🗺️" },
      { year: "2026",     title: "La Noche del Gran Sí",       desc: "Bajo la lluvia, un «sí» que reescribió nuestro destino.",          icon: "💍" },
      { year: "Agosto 1", title: "Nuestro Pacto en Cristo",    desc: "Hoy, ante Cristo y ante ustedes, nuestra historia se vuelve una.", icon: "✝️" },
    ],
  },

  // ── Versículo / cierre ────────────────────────────────────────────────────
  footer: {
    verse: [
      "Porque Dios se casará con ella,",
      "como se casa un joven con su novia;",
      "Dios la reconstruirá y vivirá feliz con ella,",
      "como vive feliz el marido con su esposa.",
    ],
    verseRef: "— Isaías 62:5",
    credit: { label: "Joel", url: "https://joel5vega.github.io" },
  },

  // ── RSVP (Google Apps Script propio de cada invitación) ───────────────────
  rsvp: {
    endpoint: "https://script.google.com/macros/s/AKfycbwPRR8OShetBXmXNtqgkgFnOveNJv550ib7NhkW_DL42m5uhcVDXWtaC2oJF1dHkbstQw/exec",
    successMessage: "Tu asistencia ha sido confirmada. ¡Nos vemos el 1 de agosto para celebrar juntos!",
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
