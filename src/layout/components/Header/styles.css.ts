import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

export const container = style({
  width: "100%",
  position: "fixed",
  top: 0,
  left: 0,
  zIndex: 100,
  backgroundColor: colors.darkGreen,
  boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
});

export const icon = style({
  width: "1.75rem",
  height: "1.75rem",
});

// ===== CONTEÚDO DESKTOP =====
export const content = style({
  maxWidth: "1180px",
  height: "74px",

  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",

  margin: "0 auto",
  padding: "0 1rem",

  "@media": {
    [mediaQueries.smartphone]: {
      display: "none",
    },
  },
});

// ===== LOGO (texto, não imagem) =====
export const logoLink = style({
  display: "inline-flex",
  alignItems: "baseline",
  gap: "0.12em",

  color: "white",
  fontFamily: typography.title,
  fontWeight: 800,
  fontSize: "1.35rem",
  letterSpacing: "-0.02em",
  lineHeight: 1,
  textDecoration: "none",
});

export const logoOn = style({
  color: colors.terracota,
});

export const logoSub = style({
  color: "white",
  fontWeight: 600,
  fontSize: "0.62em",
  letterSpacing: "0.04em",
  opacity: 0.9,
});

// ===== NAVEGAÇÃO DESKTOP =====
export const navContainer = style({
  display: "flex",
  alignItems: "center",
  gap: "2rem",
});

export const navLink = style({
  color: "#E8E8E8",
  fontFamily: typography.body,
  fontWeight: 500,
  fontSize: "0.92rem",
  textDecoration: "none",
  transition: "color 0.2s ease",

  ":hover": {
    color: colors.terracota,
  },

  selectors: {
    "&[aria-current='page']": {
      color: colors.terracota,
    },
  },
});
