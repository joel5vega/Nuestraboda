import { invitation } from "../../config/invitation.config";
import { colors, fonts, gradients } from "../../styles/theme";

// Sección de regalos con código QR. Textos y archivo del QR salen de
// invitation.gift; el QR se guarda en public/assets/.
const S = {
  section: { padding: "4rem 1.5rem 5rem", textAlign: "center" as const },
  heading: { fontFamily: fonts.display, color: colors.textPrimary, fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 400, fontStyle: "italic" as const, margin: 0 },
  card:    { background: colors.surface, border: `1px solid ${colors.border}`, borderRadius: "8px", padding: "clamp(1.5rem, 4vw, 2.5rem)", maxWidth: "560px", margin: "0 auto", backdropFilter: "blur(6px)", boxShadow: "0 8px 32px rgba(47,62,42,0.10)" },
  text:    { fontFamily: fonts.serif, color: colors.textPrimary, fontSize: "1.05rem", lineHeight: 1.8, maxWidth: "440px", margin: "0 auto 1rem" },
  qrFrame: { background: "#FFFFFF", padding: "12px", borderRadius: "12px", width: "fit-content", margin: "1.5rem auto 1rem", border: `1px solid ${colors.borderLight}`, boxShadow: "0 8px 24px rgba(47,62,42,0.15)" },
  qr:      { width: 190, height: 190, display: "block" },
  note:    { fontFamily: fonts.sans, fontSize: "0.72rem", letterSpacing: "0.16em", textTransform: "uppercase" as const, color: colors.textMid, margin: 0 },
} as const;

export function GiftSection() {
  const g = invitation.gift;
  return (
    <div style={S.section}>
      {/* Encabezado: mismo estilo que "El día en detalle" y "Nuestros momentos" */}
      <h2 style={S.heading}>{g.label}</h2>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "0.75rem", margin: "1rem 0 2rem" }}>
        <div style={{ height: "1px", width: "50px", background: gradients.lineLeft }} />
        <svg width="8" height="8" viewBox="0 0 8 8"><circle cx="4" cy="4" r="2.8" fill={colors.accentTeal} opacity="0.5" /></svg>
        <div style={{ height: "1px", width: "50px", background: gradients.lineRight }} />
      </div>

      <div style={S.card}>
        {g.lines.map((line) => (
          <p key={line} style={S.text}>{line}</p>
        ))}

        <div style={S.qrFrame}>
          <img src={`${import.meta.env.BASE_URL}${g.qr}`} alt={g.qrAlt} style={S.qr} />
        </div>

        {g.note && <p style={S.note}>{g.note}</p>}
      </div>
    </div>
  );
}