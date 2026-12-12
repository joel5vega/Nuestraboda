// ─────────────────────────────────────────────────────────────────────────────
// TEMA GLOBAL — Betania & Joel
// Edita solo este archivo para cambiar toda la paleta del sitio
// ─────────────────────────────────────────────────────────────────────────────

// ── 1. PALETA DE COLORES ─────────────────────────────────────────────────────

export const colors = {
  // Superficies - AHORA TODO CLARO CON EL COLOR PRINCIPAL
  bgDark:       "#CDDAC1",   // verde salvia claro principal (antes #2E3829)
  bgMid:        "#CDDAC1",
  bgCard:       "#D9E6CC",   // tarjeta más clara
  bgCardLight:  "#E8EFE2",
  bgLight:      "#F5F7F5",   // crema salvia
  bgWhite:      "#FFFFFF",

  // Texto - ahora oscuro sobre fondo claro
  textPrimary:  "#4A5448",   // sobre fondos claros (antes #F1EFEA)
  textDark:     "#4A5448",   // verde gris oscuro
  textMid:      "#5A6455",
  textMuted:    "#7A8478",

  // Acentos principales (salvia)
  accentBlue:   "#CDDAC1",   // color principal
  accentTeal:   "#8AA07E",   // para hover y bordes activos
  accentTealDim:"#A8BFA0",
  accentLeaf:   "#8AA07E",

  // Acentos secundarios
  accentGold:   "#B9A97A",
  accentTerra:  "#A98B6B",
  accentSage:   "#CDDAC1",
  accentCafe:   "#8B7B5E",

  // Utilidades
  overlay:      "rgba(205,218,193,0.95)",
  overlayMid:   "rgba(205,218,193,0.5)",
  border:       "rgba(138,160,126,0.35)",
  borderLight:  "rgba(138,160,126,0.15)",
  divider:      "rgba(90,100,85,0.25)",
} as const;
// ── 2. TIPOGRAFÍAS ───────────────────────────────────────────────────────────
export const fonts = {
  display: "'Cormorant Garamond', Georgia, serif",
  serif:   "'Cormorant Garamond', Georgia, serif",
  sans:    "'Lato', 'Helvetica Neue', sans-serif",
} as const;

export const shadows = {
  card:    "0 8px 40px rgba(90,100,85,0.12)",
  cardDark:"0 8px 32px rgba(90,100,85,0.20), inset 0 1px 0 rgba(255,255,255,0.5)",
  image:   "8px 8px 0px rgba(138,160,126,0.2), 16px 16px 0px rgba(138,160,126,0.1)",
  glow:    "0 0 20px rgba(138,160,126,0.2)",
  splash:  "0 20px 60px rgba(90,100,85,0.25), 0 4px 16px rgba(90,100,85,0.15)",
} as const;

export const gradients = {
  heroOverlay:   "linear-gradient(to bottom, rgba(205,218,193,0.72) 0%, rgba(205,218,193,0.55) 50%, rgba(205,218,193,0.8) 100%)",
  imageOverlay:  "linear-gradient(to bottom, transparent 60%, rgba(205,218,193,0.6))",
  sectionDark:   "linear-gradient(to bottom, #CDDAC1, #D9E6CC)",
  cardDark:      "linear-gradient(135deg, #D9E6CC, #CDDAC1)",
  cardDress:     "linear-gradient(135deg, #CDDAC1, #D9E6CC)",
  lineLeft:      `linear-gradient(to right, transparent, #8AA07E)`,
  lineRight:     `linear-gradient(to left,  transparent, #8AA07E)`,
  flipCard:      "linear-gradient(160deg, #D9E6CC 0%, #CDDAC1 100%)",
  cardHighlight: "linear-gradient(to bottom, rgba(255,255,255,0.4) 0%, transparent 50%)",
} as const;

// ── 6. DRESS CODE
export const dressPalette = [
  { color: colors.accentBlue,  label: "Salvia claro" },
  { color: "#F5F7F5",          label: "Crema"        },
  { color: "#A8BFA0",          label: "Gris sage"     },
  { color: colors.accentCafe,  label: "Café rústico"  },
  { color: colors.accentTeal,  label: "Verde oliva"   },
] as const;

// ── 7. PAGE BG - ya no oscuro
export const pageBg = `linear-gradient(to bottom,
  #CDDAC1  0%,
  #D9E6CC  18%,
  #E8EFE2  35%,
  #F5F7F5  52%,
  #E8EFE2 70%,
  #D9E6CC  85%,
  #CDDAC1  100%
)`;

// ── 5. RADIOS Y ESPACIADO ────────────────────────────────────────────────────
export const radius = {
  sm: "4px",
  md: "6px",
  lg: "12px",
  full: "9999px",
} as const;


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
