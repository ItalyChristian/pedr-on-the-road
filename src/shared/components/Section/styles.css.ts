import { style } from "@vanilla-extract/css";
import { mediaQueries } from "../../styles/breakpoints";
import { colors } from "../../styles/colors.css";
import { flexColumnCenter } from "../../styles/grid-system.css";

export const wrapper = style([
  flexColumnCenter,
  {
    // paddingBlock: "1rem"
    padding: "2rem 2rem",

    "@media": {
      [mediaQueries.smartphone]: {
        paddingInline: "1.5rem",
      },
    },
  },
]);

export const container = style([
  flexColumnCenter,
  {
    maxWidth: "1180px",
    gap: "1.5rem",
  },
]);

export const titleContainer = style([
  flexColumnCenter,
  {
    "@media": {
      [mediaQueries.smartphone]: {
        textAlign: "center",
      },
    },
  },
]);

export const title = style({
  fontSize: "2rem",
  fontWeight: 700,
});

export const underline = style({
  width: "70px",
  height: "4px",

  margin: "0 auto",

  background: colors.terracota,
  borderRadius: "2px",
});

export const description = style({
  maxWidth: "560px",

  marginBottom: "1rem",

  textAlign: "center",
  opacity: 0.9,
});
