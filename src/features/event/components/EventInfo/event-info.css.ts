import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { style } from "@vanilla-extract/css";

export const eventMeta = style({
  display: "flex",
  flexDirection: "column",
  gap: 16,

  marginBottom: 40,
  "@media": {
    [mediaQueries.tablet]: {
      textAlign: "left",
    },
  },
});

export const metaItem = style({
  display: "flex",
  alignItems: "center",
  gap: 12,
  fontSize: ".95rem",
});

export const metaIcon = style({
  width: 40,
  height: 40,

  display: "flex",
  alignItems: "center",
  justifyContent: "center",

  backgroundColor: "white",
  borderRadius: "50%",

  flexShrink: 0,
  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
});

export const metaTextStrong = style({
  display: "block",

  color: colors.darkGreen,
  fontFamily: "'Montserrat', sans-serif",
  fontSize: ".9rem",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
});

export const metaTextSpan = style({
  color: colors.smokeyGrey,
});
