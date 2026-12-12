import { colors, fonts, gradients } from "../../styles/theme";
const S = {
  // section:   { background: `linear-gradient(to bottom, ${colors.bgDark}, ${colors.bgCard})`, padding: "1rem 1rem 5rem 1rem" },
  label:     { fontFamily: fonts.sans, fontSize: "0.7rem", letterSpacing: "0.45em", textTransform: "uppercase" as const, color: colors.accentBlue, marginBottom: "0.75rem" },
  heading:   { fontFamily: fonts.display, color: colors.textPrimary, fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 400, fontStyle: "italic" as const, margin: "0 0 0.5rem" },
  deadline:  { fontFamily: fonts.serif, fontStyle: "italic" as const, color: colors.accentBlue, fontSize: "0.95rem", opacity: 0.8 },
  card:      { background: "rgba(255,255,255,0.03)", border: `1px solid ${colors.border}`, borderRadius: "8px", padding: "clamp(1.5rem, 4vw, 3rem)", maxWidth: "560px", margin: "0 auto", backdropFilter: "blur(4px)" },
  fieldLabel:{ fontFamily: fonts.sans, fontSize: "0.72rem", letterSpacing: "0.2em", textTransform: "uppercase" as const, color: colors.accentBlue, display: "block", marginBottom: "8px" },
  input:     { background: "rgba(74,127,165,0.06)", border: `1px solid rgba(74,127,165,0.25)`, borderRadius: "4px", color: colors.textPrimary, fontFamily: fonts.serif, fontSize: "1rem", padding: "12px 16px", width: "100%", outline: "none", transition: "border-color 0.2s ease, background 0.2s ease", caretColor: colors.accentBlue } as React.CSSProperties,
  btn:       { width: "100%", padding: "1rem", background: `linear-gradient(135deg, ${colors.accentTeal}, #3A6585)`, color: colors.textPrimary, fontFamily: fonts.sans, fontSize: "0.78rem", letterSpacing: "0.3em", textTransform: "uppercase" as const, border: `1px solid rgba(143,175,194,0.2)`, borderRadius: "4px", boxShadow: "0 4px 20px rgba(74,127,165,0.3)", cursor: "pointer", transition: "opacity 0.2s ease, transform 0.15s ease" },
  giftBox: {
  marginTop: "0.5rem",
  padding: "1.25rem",
  border: `1px solid rgba(143,175,194,0.18)`,
  borderRadius: "8px",
  background: "rgba(255,255,255,0.04)",
  textAlign: "center" as const,
},
giftText: {
  fontFamily: fonts.serif,
  color: colors.textPrimary,
  fontSize: "0.98rem",
  lineHeight: 1.75,
  maxWidth: "420px",
  margin: "0 auto 1rem",
},
giftQrWrap: {
  background: "#FFFFFF",
  padding: "10px",
  borderRadius: "10px",
  width: "fit-content",
  margin: "0 auto 0.85rem",
  boxShadow: "0 8px 24px rgba(0,0,0,0.18)",
},
giftNote: {
  fontFamily: fonts.sans,
  fontSize: "0.72rem",
  letterSpacing: "0.16em",
  textTransform: "uppercase" as const,
  color: colors.accentBlue,
  opacity: 0.9,
},
} as const;
export function GiftSection() {
  return (
    <div
       style={S.heading}
    >
      <h2
        style={{
          fontSize: "2.2rem",
          marginBottom: 20,
          // fontFamily: "'Playfair Display', serif",
          alignContent: "center",
        }}
      >
        {/* Regalos */}
      </h2>

      <p
        style={{
          maxWidth: 620,
          margin: "0 auto 18px",
          lineHeight: 1.8,
          fontSize: "1.05rem",
        }}
      >
        El mejor regalo es su presencia en nuestro gran día.
      </p>

      <p
        style={{
          maxWidth: 620,
          margin: "0 auto 28px",
          lineHeight: 1.8,
          fontSize: "1.05rem",
        }}
      >
        Pero si desean hacernos un obsequio, pueden hacerlo mediante este código QR.
      </p>

      <div
        style={{
          background: "#FFFFFF",
          padding: 16,
          borderRadius: 20,
          width: "fit-content",
          margin: "0 auto 20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
        }}
      >
        <img
          src={`${import.meta.env.BASE_URL}assets/qr-regalo.jpeg`}
          alt="Código QR para regalo"
          style={{
            width: 190,
            height: 190,
            display: "block",
          }}
        />
      </div>

   
    </div>
  );
}