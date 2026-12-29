import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

export const wrapper = style({
  backgroundColor: colors.darkSky,
  color: colors.iron,
  padding: "72px 24px 32px",
});

export const container = style({
  maxWidth: "1100px",
  margin: "0 auto",
});

/* ===== GRADE PRINCIPAL ===== */
export const grid = style({
  display: "grid",
  gridTemplateColumns: "1.4fr 1fr 1fr 1fr",
  gap: "40px",
  paddingBottom: "48px",
  borderBottom: `1px solid rgba(255, 255, 255, 0.12)`,

  "@media": {
    [mediaQueries.tablet]: {
      gridTemplateColumns: "1fr 1fr",
    },
    [mediaQueries.smartphone]: {
      gridTemplateColumns: "1fr",
      gap: "28px",
    },
  },
});

/* ===== MARCA ===== */
export const brand = style({
  "@media": {
    [mediaQueries.tablet]: {
      gridColumn: "1 / -1",
    },
  },
});

export const logo = style({
  display: "inline-flex",
  alignItems: "baseline",
  gap: "0.12em",

  color: colors.platinum,
  fontFamily: typography.title,
  fontWeight: 800,
  fontSize: "1.6rem",
  letterSpacing: "-0.02em",
  textDecoration: "none",
  marginBottom: "14px",
});

export const logoOn = style({
  color: colors.terracota,
  marginLeft: "-0.2rem",
});

export const logoSub = style({
  color: colors.platinum,
  fontWeight: 600,
  fontSize: "0.62em",
  letterSpacing: "0.04em",
  opacity: 0.9,
});

export const brandText = style({
  fontFamily: typography.body,
  fontSize: "0.9rem",
  color: colors.platinum,
  lineHeight: 1.6,
  maxWidth: "280px",
});

/* ===== COLUNAS ===== */
export const col = style({});

export const colTitle = style({
  fontFamily: typography.title,
  fontSize: "0.75rem",
  fontWeight: 700,
  letterSpacing: "0.12em",
  textTransform: "uppercase",
  color: colors.platinum,
  marginBottom: "14px",
});

export const list = style({
  listStyle: "none",
  padding: 0,
  margin: 0,

  fontFamily: typography.body,
  fontSize: "0.9rem",
  color: colors.platinum,
  lineHeight: 1.7,
});

/* ===== REDES SOCIAIS (quadradinhos) ===== */
export const socialRow = style({
  display: "flex",
  gap: "10px",
  marginTop: "6px",
});

export const socialBtn = style({
  width: "38px",
  height: "38px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  borderRadius: "10px",
  backgroundColor: "rgba(255, 255, 255, 0.07)",
  border: "1px solid rgba(255, 255, 255, 0.12)",
  color: colors.platinum,
  textDecoration: "none",
  transition: "background 0.2s ease, color 0.2s ease, transform 0.2s ease",

  ":hover": {
    backgroundColor: colors.sky,
    borderColor: colors.sky,
    color: "#fff",
    transform: "translateY(-2px)",
  },

  ":focus-visible": {
    outline: `2px solid ${colors.sky}`,
    outlineOffset: "2px",
  },
});

export const socialIcon = style({
  fontSize: "1rem",
  fill: colors.platinum,
});

/* ===== BARRA INFERIOR ===== */
export const bottomBar = style({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: "16px",
  flexWrap: "wrap",
  paddingTop: "24px",

  color: colors.quillGrey,
  fontFamily: typography.body,
  fontSize: "0.82rem",

  "@media": {
    [mediaQueries.smartphone]: {
      flexDirection: "column",
      alignItems: "flex-start",
    },
  },
});

export const copyright = style({
  display: "inline-flex",
  alignItems: "center",
  color: colors.platinum,
});

export const bottomDivider = style({
  width: "28px",
  height: "2px",

  display: "inline-block",

  backgroundColor: colors.sky,
  borderRadius: "2px",
  marginRight: "10px",
});

export const tagline = style({
  color: colors.platinum,
});
