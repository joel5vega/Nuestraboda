import { invitation } from "../../config/invitation.config";
import { colors, fonts } from "../../styles/theme";

// Código de vestimenta + gama de colores. Todo el contenido sale de
// invitation.dressCode (title, style, paletteName, colors).
export function DressCode() {
  const d = invitation.dressCode;

  return (
    <div style={{ padding: "5rem 1.5rem", textAlign: "center" }}>
      <p style={{ fontFamily: fonts.sans, fontSize: "0.7rem", letterSpacing: "0.4em", textTransform: "uppercase", color: colors.accentBlue, marginBottom: "0.75rem" }}>
        {d.title}
      </p>

      <h2 style={{ fontFamily: fonts.display, fontStyle: "italic", fontWeight: 400, fontSize: "clamp(2rem, 6vw, 3rem)", color: colors.textPrimary, margin: 0 }}>
        {d.style}
      </h2>

      {/* <p style={{ fontFamily: fonts.serif, fontSize: "1.05rem", color: colors.textMid, margin: "1.75rem 0 1.5rem" }}>
        {d.paletteTitle}: <strong style={{ fontWeight: 600 }}>{d.paletteName}</strong>
      </p> */}

      {/* Gama de colores */}
      {/* <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "0.6rem 0.5rem" }}>
        {d.colors.map((c) => (
          <div key={c.color} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}>
            <span style={{
              width: 48, height: 48, borderRadius: "50%", background: c.color,
              border: `1px solid ${colors.border}`, boxShadow: "0 4px 14px rgba(0,0,0,0.12)",
            }} />
            <span style={{ fontFamily: fonts.sans, fontSize: "0.68rem", letterSpacing: "0.04em", color: colors.textMid, maxWidth: 58, lineHeight: 1.25 }}>
              {c.label}
            </span>
          </div>
        ))}
      </div> */}
    </div>
  );
}
