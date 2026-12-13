import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

export const card = style({
  width: "100%",

  position: "relative",

  aspectRatio: "1",
  borderRadius: "12px",
  overflow: "hidden",
  cursor: "pointer",
  backgroundColor: "#ccc",

  selectors: {
    "&:focus-visible": {
      outline: `3px solid ${colors.terracota}`,
      outlineOffset: "2px",
    },
  },
});

export const imageWrapper = style({
  position: "absolute",
  inset: 0,
  transition: "filter 0.45s ease, transform 0.45s ease",

  selectors: {
    [`${card}:hover &`]: {
      filter: "grayscale(100%) brightness(0.75)",
      transform: "scale(1.06)",
    },
  },
});

export const overlay = style({
  display: "flex",
  alignItems: "flex-end",
  padding: "20px",
  position: "absolute",

  inset: 0,
  background:
    "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.25) 55%, rgba(0,0,0,0) 100%)",
  opacity: 0,
  transition: "opacity 0.35s ease",

  selectors: {
    [`${card}:hover &`]: {
      opacity: 1,
    },
  },
});

export const content = style({
  color: "white",
  transform: "translateY(12px)",
  transition: "transform 0.35s ease",

  selectors: {
    [`${card}:hover &`]: {
      transform: "translateY(0)",
    },
  },
});

export const title = style({
  color: "white",
  fontFamily: typography.title,
  fontWeight: 700,
  fontSize: "1.05rem",
  lineHeight: 1.25,
  marginBottom: "2px",
});

export const date = style({
  fontFamily: typography.body,
  fontSize: "0.78rem",
  color: colors.terracota,
  fontWeight: 600,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
});

export const linkWrapper = style({
  width: "100%",
  height: "100%",

  display: "block",

  textDecoration: "none",
  color: "inherit",
});
