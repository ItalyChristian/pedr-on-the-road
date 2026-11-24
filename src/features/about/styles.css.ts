import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { style } from "@vanilla-extract/css";

export const grid = style({
  maxWidth: "1180px",

  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  alignItems: "center",
  gap: "3.2rem",

  marginTop: "2rem",
  marginBottom: "1rem",

  "@media": {
    [mediaQueries.smartphone]: {
      gridTemplateColumns: "1fr",
    },
  },
});

export const subheading = style({
  color: colors.darkGreen,
  fontWeight: 800,
  fontSize: "1.9rem",
  marginBottom: "1rem",
});

export const imageContainer = style({
  borderRadius: "1rem",
  overflow: "hidden",
  boxShadow: "0 8px 30px rgba(0,0,0,.15)",
  aspectRatio: "4/3",
});

export const text = style({
  color: "#444",
});
