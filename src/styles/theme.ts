// ─────────────────────────────────────────────────────────────────────────────
// TEMA GLOBAL — página clara sobre fondo vectorial
// Edita solo este archivo para cambiar toda la paleta del sitio
// ─────────────────────────────────────────────────────────────────────────────

// ── 1. PALETA DE COLORES ─────────────────────────────────────────────────────
export const colors = {
  // Superficies (la página es clara; el fondo vectorial va detrás)
  bgDark:       "#2F3E2A",   // verde bosque: overlays, barra de navegación, botones
  bgMid:        "#394A33",
  bgCard:       "#26301F",   // (usado también como color de títulos)
  bgCardLight:  "#4F6B43",
  bgLight:      "#F5F4EF",   // color base = color de los bordes de la imagen de fondo
  bgWhite:      "#FFFFFF",

  // Texto sobre superficie clara  (contraste sobre #F6F8F3)
  textPrimary:  "#26301F",   // 12.9:1  títulos y cuerpo
  textDark:     "#26301F",
  textMid:      "#3F4C37",   //  8.5:1
  textMuted:    "#4E5A47",   //  6.6:1  (4.6:1 sobre el lavado más oscuro)

  // Acentos (todos ≥ 4.5:1 sobre la página, aptos para texto)
  accentBlue:   "#3F5A35",   //  7.0:1  etiquetas, enlaces
  accentTeal:   "#2F4A28",   //  8.9:1  botones, íconos, hover
  accentLeaf:   "#3F5A35",
  accentTealDim:"#2F4428",
  dustyBlue:    "#3F5A35",   // etiquetas pequeñas

  // Acentos secundarios
  accentGold:   "#66531D",   //  dorado apto para texto
  accentTerra:  "#7E4540",   // rosa palo oscuro (texto)
  accentSage:   "#6B7C5E",
  accentCafe:   "#8B7B5E",

  // Decorativos (NO usar para texto: contraste < 3:1)
  sageSoft:     "#A8BFA0",
  sageWash:     "#CDDAC1",
  goldSoft:     "#B9A97A",
  blush:        "#E8C4BC",   // rosa suave (pétalos, detalles)

  // Utilidades
  surface:      "rgba(255,255,255,0.58)",  // tarjetas translúcidas sobre el fondo
  overlay:      "rgba(30,41,27,0.95)",
  overlayMid:   "rgba(47,62,42,0.5)",
  border:       "rgba(165,139,78,0.40)",   // hilo dorado
  borderLight:  "rgba(165,139,78,0.20)",
  divider:      "rgba(0,0,0,0.4)",
} as const;

// Misma paleta pero para texto sobre foto u oscuro (Hero, Navbar, reproductor)
export const colorsOnDark = {
  ...colors,
  textPrimary:  "#F6F8F3",
  textDark:     "#F6F8F3",
  accentBlue:   "#CFDCC4",
  accentTeal:   "#A8C09A",
  accentLeaf:   "#A8C09A",
  border:       "rgba(207,220,196,0.30)",
  borderLight:  "rgba(207,220,196,0.14)",
} as const;
// ── 2. TIPOGRAFÍAS ───────────────────────────────────────────────────────────
export const fonts = {
  display: "'Cormorant Garamond', Georgia, serif", // nombres, títulos románticos
  serif:   "'Crimson Text', Georgia, serif",      // fechas, citas, textos elegantes
  sans:    "'Lato', 'Helvetica Neue', sans-serif",// labels, datos, UI
} as const;

// ── 3. SOMBRAS ───────────────────────────────────────────────────────────────
export const shadows = {
  card:    "0 8px 32px rgba(47,62,42,0.10)",
  cardDark:"0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.05)",
  image:   "8px 8px 0px rgba(79,107,67,0.2), 16px 16px 0px rgba(79,107,67,0.1)",
  glow:    "0 0 20px rgba(79,107,67,0.2)",
  splash:  "0 20px 60px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)",
} as const;

// ── 4. GRADIENTES ────────────────────────────────────────────────────────────
export const gradients = {
  heroOverlay:   "linear-gradient(to bottom, rgba(26,36,23,0.62) 0%, rgba(26,36,23,0.55) 50%, rgba(26,36,23,0.78) 100%)",
  imageOverlay:  "linear-gradient(to bottom, transparent 60%, rgba(47,62,42,0.6))",
  sectionDark:   "linear-gradient(to bottom, #394A33, #2F3E2A)",
  cardDark:      "linear-gradient(135deg, #4F6B43, #2F3E2A)",
  cardDress:     "linear-gradient(135deg, #2F3E2A, #4F6B43)",
  lineLeft:      `linear-gradient(to right, transparent, #4F6B43)`,
  lineRight:     `linear-gradient(to left,  transparent, #4F6B43)`,
  flipCard:      "linear-gradient(160deg, #4F6B43 0%, #2F3E2A 100%)",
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
  { color: "#A8BFA0",            label: "Salvia"       },
  { color: "#F1EFEA",            label: "Crema"        },
  { color: "#4F6B43",            label: "Verde bosque" },
  { color: colors.goldSoft,      label: "Dorado suave" },
  { color: colors.accentCafe,    label: "Café rústico" },
] as const;

// ── 7. EXPORT DEFAULT (compatibilidad con imports anteriores) ─────────────────
// Mantiene el shape que ya usan HeroSection, OurStory, Gallery, CountdownTimer
const theme = {
  colors: {
    primary:  colors.accentBlue,
    secondary: colors.accentSage,
    accent:   colors.accentTerra,
    gold:     colors.accentGold,
    cream:    colors.textPrimary,   // = tinta oscura (texto sobre la página clara)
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
export const pageBg = colors.bgLight;