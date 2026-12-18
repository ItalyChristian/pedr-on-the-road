import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

// ===== BOTÃO BURGER (só aparece no mobile) =====
export const buttonBurger = style({
  width: "3rem",
  height: "3rem",

  display: "none",
  alignItems: "center",
  justifyContent: "center",
  position: "fixed",
  top: "1rem",
  right: "1.5rem",
  zIndex: 110,

  background: "none",
  border: "none",
  cursor: "pointer",
  color: "white",

  "@media": {
    [mediaQueries.smartphone]: {
      display: "flex",
    },
  },
});

// ===== MENU MOBILE =====
export const menuMobileContainer = style({
  display: "none",

  position: "fixed",
  inset: 0,
  width: "100%",
  height: "100%",
  margin: 0,
  padding: 0,
  border: "none",
  backgroundColor: colors.linen,

  "@media": {
    [mediaQueries.smartphone]: {
      selectors: {
        "&:popover-open": {
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        },
      },
    },
  },
});

export const buttonClose = style({
  width: "3rem",
  height: "3rem",

  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  position: "absolute",
  top: "1rem",
  right: "1.5rem",

  background: "none",
  border: "none",
  cursor: "pointer",
});

export const navMobile = style({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  gap: "1.5rem",
});

export const navLinkMobile = style({
  color: colors.darkGreen,
  fontFamily: typography.title,
  fontWeight: 600,
  fontSize: "1.2rem",
  textDecoration: "none",
  transition: "color 0.2s ease",

  ":hover": {
    color: colors.terracota,
  },
});

export const mobileLogoLink = style({
  color: colors.darkGreen,
  fontFamily: typography.title,
  fontWeight: 800,
  fontSize: "1.35rem",
  letterSpacing: "-0.02em",
  lineHeight: 1,
  textDecoration: "none",
  position: "absolute",
  top: "1.75rem",
  left: "1.5rem",
});

export const icon = style({
  width: "1.75rem",
  height: "1.75rem",
  transition: "color 0.2s ease",
});
