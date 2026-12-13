import { style, styleVariants } from "@vanilla-extract/css";
import { mediaQueries } from "../breakpoints";
import { colors } from "../colors.css";
import { flexCenter } from "../grid-system.css";
import { typography } from "../typography";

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
      backgroundColor: colors.terracotaDark,
      transform: "translateY(-2px)",
    },
  },
  witheOutlined: {
    border: "2px solid #fff",
    backgroundColor: "transparent",

    ":hover": {
      color: colors.darkGreen,
      backgroundColor: "white",
      transform: "translateY(-2px)",
    },
  },
});

export const linkButtonTerracota = style([
  linkButton,
  linkButtonVariants.terracota,
]);
export const linkButtonOutlined = style([
  linkButton,
  linkButtonVariants.witheOutlined,
]);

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
