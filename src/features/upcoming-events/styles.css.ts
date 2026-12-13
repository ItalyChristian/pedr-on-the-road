import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { style } from "@vanilla-extract/css";

export const grid = style({
  display: "flex",
  gap: "1.5rem",

  "@media": {
    [mediaQueries.smartphone]: {
      flexDirection: "column",
      paddingInline: "0.5rem",
    },
  },
});
