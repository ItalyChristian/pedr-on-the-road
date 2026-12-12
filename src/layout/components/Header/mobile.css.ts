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
    "screen and (max-width: 768px)": {
      display: "flex",
    },
  },
});

// ===== MENU MOBILE =====
export const menuMobileContainer = style({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  gap: "1.5rem",
  padding: "2rem",

  position: "fixed",
  inset: 0,
  zIndex: 105,

  backgroundColor: colors.linen,

  "@media": {
    "screen and (min-width: 769px)": {
      display: "none",
    },
  },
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
