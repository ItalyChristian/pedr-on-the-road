import { colors } from "@/src/shared/styles/colors.css";
import { typography } from "@/src/shared/styles/typography";
import { style } from "@vanilla-extract/css";

export const card = style({
  padding: 36,
  background: "white",
  borderRadius: 16,
  boxShadow: "0 6px 24px rgba(0,0,0,.08)",
});

export const title = style({
  color: colors.darkGreen,
  fontFamily: typography.title,
  fontWeight: 800,
  fontSize: "1.6rem",

  marginBottom: 6,
});

export const sub = style({
  color: colors.smokeyGrey,
  fontSize: ".95rem",
  marginBottom: 28,
});
