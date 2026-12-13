import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { style } from "@vanilla-extract/css";

export const flexGrid = style({
  width: "100%",
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "1rem",
  margin: "0 auto",
});

export const cardWrapper = style({
  flex: "1 1 20%",
  minWidth: "200px",

  "@media": {
    [mediaQueries.tablet]: {
      flex: "1 1 40%", // Força 2 colunas em tablets
    },
    [mediaQueries.smartphone]: {
      flex: "1 1 40%", // Força 2 colunas no celular
    },
  },
});
