import { style, styleVariants } from "@vanilla-extract/css";
import { mediaQueries } from "../breakpoints";
import { colors } from "../colors.css";
import { flexCenter } from "../grid-system.css";
import { typography } from "../typography";

export const buttonsContainer = style([
  flexCenter,
  {
    gap: "1rem",

    "@media": {
      [mediaQueries.smartphone]: {
        flexDirection: "column",
      },
    },
  },
]);

export const linkButton = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "0.75rem 1.5rem",

  color: "white",
  fontFamily: typography.title,
  fontWeight: 600,
  fontSize: "0.88rem",
  textDecoration: "none",

  cursor: "pointer",
  transition: "background-color 0.2s ease, transform 0.2s ease",

  borderRadius: "50px",
});

export const linkButtonVariants = styleVariants({
  terracota: {
    border: "none",
    backgroundColor: colors.terracota,

    ":hover": {
      backgroundColor: colors.darkOrange,
      transform: "translateY(-2px)",
    },
  },
  green: {
    backgroundColor: colors.darkGreen,
    color: "white",

    ":hover": {
      backgroundColor: colors.green,
      transform: "translateY(-2px)",
    },
  },

  whiteOutlined: {
    border: "2px solid #fff",
    backgroundColor: "transparent",

    ":hover": {
      color: colors.darkGreen,
      fill: colors.darkGreen,
      backgroundColor: "white",
      transform: "translateY(-2px)",
    },
  },
  greenOutlined: {
    border: `2px solid ${colors.darkGreen}`,
    backgroundColor: "transparent",
    color: colors.darkGreen,

    ":hover": {
      color: "white",
      backgroundColor: colors.darkGreen,
      transform: "translateY(-2px)",
    },
  },
});

export const linkButtonTerracota = style([
  linkButton,
  linkButtonVariants.terracota,
]);

export const linkButtonGreen = style([linkButton, linkButtonVariants.green]);

export const linkButtonOutlinedWhite = style([
  linkButton,
  linkButtonVariants.whiteOutlined,
]);

export const linkButtonOutlinedGreen = style([
  linkButton,
  linkButtonVariants.greenOutlined,
]);
