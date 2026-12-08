// ─────────────────────────────────────────────────────────────────────────────
// TEMA GLOBAL — Betania & Joel
// Edita solo este archivo para cambiar toda la paleta del sitio
// ─────────────────────────────────────────────────────────────────────────────

// ── 1. PALETA DE COLORES ─────────────────────────────────────────────────────
export const colors = {
  // Superficies
  bgDark:       "#2E3829",   // verde bosque (secciones oscuras)
  bgMid:        "#2E3829",
  bgCard:       "#414D37",
  bgCardLight:  "#414D37",
  bgLight:      "#F1EFEA",   // crema del papel
  bgWhite:      "#FFFFFF",

  // Texto
  textPrimary:  "#F1EFEA",   // sobre fondos oscuros
  textDark:     "#2B3326",   // verde casi negro (el de OLIVIA / JAMES)
  textMid:      "#5F6B54",
  textMuted:    "#7F8A72",

  // Acentos principales (salvia)
  accentBlue:   "#9AA488",   // salvia hoja: reemplaza al azul acero
  accentTeal:   "#7C8767",   // sobrio, para hover y bordes activos
  accentTealDim:"#66714F",
  accentLeaf:   "#7C8767",

  // Acentos secundarios
  accentGold:   "#B9A97A",   // dorado apagado
  accentTerra:  "#A98B6B",
  accentSage:   "#8B9477",   // sobre del sobre
  accentCafe:   "#8B7B5E",

  // Utilidades
  overlay:      "rgba(46,56,41,0.95)",
  overlayMid:   "rgba(65,77,55,0.5)",
  border:       "rgba(154,164,136,0.35)",
  borderLight:  "rgba(154,164,136,0.15)",
  divider:      "rgba(0,0,0,0.4)",
} as const;
// ── 2. TIPOGRAFÍAS ───────────────────────────────────────────────────────────
export const fonts = {
  display: "'Cormorant Garamond', Georgia, serif",
  serif:   "'Cormorant Garamond', Georgia, serif",
  sans:    "'Lato', 'Helvetica Neue', sans-serif",
} as const;

// ── 3. SOMBRAS ───────────────────────────────────────────────────────────────
export const shadows = {
  card:    "0 8px 40px rgba(44,61,79,0.12)",
  cardDark:"0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
  image:   "8px 8px 0px rgba(124,135,103,,0.2), 16px 16px 0px rgba(124,135,103,,0.1)",
  glow:    "0 0 20px rgba(124,135,103,,0.2)",
  splash:  "0 20px 60px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)",
} as const;

// ── 4. GRADIENTES ────────────────────────────────────────────────────────────
export const gradients = {
  heroOverlay:   "linear-gradient(to bottom, rgba(30,38,26,0.72) 0%, rgba(30,38,26,0.55) 50%, rgba(30,38,26,0.8) 100%)",
  imageOverlay:  "linear-gradient(to bottom, transparent 60%, rgba(46,56,41,0.6))",
  sectionDark:   "linear-gradient(to bottom, #1E2E3E, #16232F)",
  cardDark:      "linear-gradient(135deg, #344D64, #253545)",
  cardDress:     "linear-gradient(135deg, #253545, #344D64)",
  lineLeft:      `linear-gradient(to right, transparent, #7C8767)`,
  lineRight:     `linear-gradient(to left,  transparent, #7C8767)`,
  flipCard:      "linear-gradient(160deg, #344D64 0%, #253545 100%)",
  cardHighlight: "linear-gradient(to bottom, rgba(255,255,255,0.04) 0%, transparent 50%)",
} as const;

// ── 5. RADIOS Y ESPACIADO ────────────────────────────────────────────────────
export const radius = {
  sm: "4px",
  md: "6px",
  lg: "12px",
  full: "9999px",
} as const;

// ── 6. DRESS CODE — paleta de colores sugerida para invitados ────────────────
export const dressPalette = [
  { color: colors.accentBlue,  label: "Azul acero"    },
  { color: colors.textPrimary, label: "Crema"         },
  { color: "#9EA89E",          label: "Gris sage"     },
  { color: colors.accentCafe,  label: "Café rústico"  },
  { color: colors.accentSage,  label: "Verde oliva"   },
] as const;

// ── 7. EXPORT DEFAULT (compatibilidad con imports anteriores) ─────────────────
// Mantiene el shape que ya usan HeroSection, OurStory, Gallery, CountdownTimer
const theme = {
  colors: {
    primary:  colors.accentBlue,
    secondary: colors.accentSage,
    accent:   colors.accentTerra,
    gold:     colors.accentGold,
    cream:    colors.textPrimary,
    muted:    colors.accentBlue,
    dark:     colors.bgDark,
  },
  fonts,
  shadows,
  gradients,
  heroOverlay:  gradients.heroOverlay,
  leaf:         colors.accentTeal,
  floral:       colors.accentBlue,
  border:       colors.accentBlue,
  dressPalette,
};

export default theme;

// En tu gradients o directamente como variable
export const pageBg = `linear-gradient(to bottom,
  #0A1520  0%,       /* hero oscuro */
  #0F1B28  18%,      /* countdown */
  #141E2C  35%,      /* story */
  #182230  52%,      /* event/schedule */
  #141E2C 70%,      /* gallery */
  #0F1B28  85%,      /* rsvp */
  #0A1520  100%      /* footer */
)`;