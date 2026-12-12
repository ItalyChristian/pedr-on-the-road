import { style, styleVariants } from "@vanilla-extract/css";
import { colors } from "../../styles/colors.css";
import { typography } from "../../styles/typography";

export const base = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "0.5rem",

  fontFamily: typography.title,
  fontWeight: 600,
  fontSize: "0.88rem",
  textDecoration: "none",
  whiteSpace: "nowrap",

  border: "2px solid transparent",
  borderRadius: "50px",
  cursor: "pointer",
  transition:
    "background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease, transform 0.2s ease",

  selectors: {
    "&:hover": {
      transform: "translateY(-2px)",
    },
    "&:focus-visible": {
      outline: `2px solid ${colors.terracota}`,
      outlineOffset: "2px",
    },
    "&:disabled, &[aria-disabled='true']": {
      opacity: 0.5,
      cursor: "not-allowed",
      transform: "none",
      pointerEvents: "none",
    },
  },
});

export const variant = styleVariants({
  primary: {
    backgroundColor: colors.terracota,
    color: "white",
    borderColor: colors.terracota,
    selectors: {
      "&:hover": {
        backgroundColor: colors.terracotaDark,
        borderColor: colors.terracotaDark,
      },
    },
  },
  outline: {
    backgroundColor: "transparent",
    color: "white",
    borderColor: "white",
    selectors: {
      "&:hover": {
        backgroundColor: "white",
        color: colors.darkGreen,
      },
    },
  },
});

export const size = styleVariants({
  sm: { padding: "0.5rem 1rem", fontSize: "0.8rem" },
  md: { padding: "0.75rem 1.5rem" },
  lg: { padding: "0.9rem 2rem", fontSize: "0.95rem" },
});
