import { style } from "@vanilla-extract/css";
import { colors } from "../colors.css";
import { typography } from "../typography";

export const field = style({
  display: "flex",
  flexDirection: "column",
  gap: 6,

  marginBottom: 20,
});

export const label = style({
  color: colors.darkGreen,
  fontFamily: typography.title,
  fontWeight: 600,
  fontSize: ".85rem",
});

export const row = style({
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 16,

  "@media": {
    "(max-width: 600px)": {
      gridTemplateColumns: "1fr",
    },
  },
});

export const error = style({
  color: "#dc2626",
  fontSize: ".8rem",
});

export const selectTrigger = style({
  width: "100%",
});
