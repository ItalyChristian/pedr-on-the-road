import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

export const orgBar = style({
  backgroundColor: "#fff",
  borderBottom: "1px solid #e6ddcf",
  padding: 24,
});

export const orgBarContainer = style({
  maxWidth: 1100,
  margin: "0 auto",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: 24,
  flexWrap: "wrap",
  "@media": {
    [mediaQueries.tablet]: {
      flexDirection: "column",
      justifyContent: "center",
      textAlign: "center",
    },
  },
});

export const orgItem = style({
  display: "flex",
  alignItems: "center",
  gap: 16,
  "@media": {
    [mediaQueries.tablet]: {
      flexDirection: "column",
      gap: 8,
    },
  },
});

export const orgLabel = style({
  fontSize: ".75rem",
  fontFamily: typography.title,
  fontWeight: 700,
  textTransform: "uppercase",
  letterSpacing: ".1em",
  color: colors.smokeyGrey,
  textAlign: "right",
  lineHeight: 1.2,
  "@media": {
    [mediaQueries.tablet]: {
      textAlign: "center",
    },
  },
});

export const orgLogo = style({
  width: 240,
  maxWidth: "100%",
  height: "auto",
  objectFit: "contain",
  "@media": {
    [mediaQueries.tablet]: {
      width: 180,
    },
  },
});

export const orgPartner = style({
  fontFamily: "Georgia, serif",
  fontStyle: "italic",
  fontWeight: "bold",
  fontSize: "1.3rem",
  color: "#b8860b",
});
