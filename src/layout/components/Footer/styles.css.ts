import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import {
  flexCenter,
  flexColumnCenter,
} from "@/src/shared/styles/grid-system.css";
import { style } from "@vanilla-extract/css";

export const wrapper = style([
  flexColumnCenter,
  {
    gap: "0.5rem",
    paddingBlock: "2rem",

    color: colors.iron,
    fontSize: "0.9rem",
    backgroundColor: colors.darkGreen,

    textAlign: "center",
  },
]);

export const links = style([
  flexCenter,
  {
    gap: "1rem",

    "@media": {
      [mediaQueries.smartphone]: {
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
      },
    },
  },
]);

export const link = style({
  display: "flex",
  alignItems: "center",
  gap: "0.2rem",

  color: colors.linen,
  textDecoration: "none",
  // margin-bottom:14px
});

export const icon = style({
  color: colors.linen,
  fill: colors.linen,
  fontSize: "1.5rem",
});

export const bottom = style({
  color: colors.iron,
  opacity: 0.9,

  "@media": {
    [mediaQueries.smartphone]: {
      paddingInline: "1rem",
    },
  },
});
