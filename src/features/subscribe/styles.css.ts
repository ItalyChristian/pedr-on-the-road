import { colors } from "@/src/shared/styles/colors.css";
import { style } from "@vanilla-extract/css";

export const icon = style({
  color: "white",
  fill: "white",
  transition: "color .2s, fill .2s",
});

export const hover = style({
  selectors: {
    "&:hover": {
      color: colors.darkGreen,
    },
  },
});

export const hoverIcon = style({
  selectors: {
    [`${hover}:hover &`]: {
      color: colors.darkGreen,
      fill: colors.darkGreen,
    },
  },
});
