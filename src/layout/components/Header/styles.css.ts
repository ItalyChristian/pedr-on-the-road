import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

export const container = style({
  width: "100vw",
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
      display: "flex",
    },
    "(min-width: 769px) and (max-width: 1420px)": {
      maxWidth: "800px",
    },
  },
});

// ===== LOGO (texto, não imagem) =====
export const logoLink = style({
  display: "inline-flex",
  alignItems: "baseline",
  gap: "0.12em",

  color: colors.platinum,
  fontFamily: typography.title,
  fontWeight: 800,
  fontSize: "1.35rem",
  letterSpacing: "-0.02em",
  lineHeight: 1,
  textDecoration: "none",
});

// ===== NAVEGAÇÃO DESKTOP =====
export const navContainer = style({
  display: "flex",
  alignItems: "center",
  gap: "2rem",

  "@media": {
    [mediaQueries.smartphone]: {
      display: "none",
    },
  },
});

export const navLink = style({
  display: "inline-flex",
  gap: "0.2rem",

  color: colors.platinum,
  fontFamily: typography.body,
  fontWeight: 600,
  fontSize: "1rem",
  textDecoration: "none",
  position: "relative",
  paddingBottom: "4px",
  transition: "color 0.2s ease",

  selectors: {
    "&::after": {
      content: '""',
      position: "absolute",
      bottom: 0,
      left: 0,
      width: "100%",
      height: "2px",
      backgroundColor: colors.terracota,
      transform: "scaleX(0)",
      transformOrigin: "center",
      transition: "transform 0.3s ease",
    },

    "&:hover::after": {
      transform: "scaleX(1)",
    },

    "&[aria-current='page']": {
      color: colors.platinum,
      fontWeight: 500,
    },

    "&[aria-current='page']::after": {
      transform: "scaleX(1)",
    },
  },
});
