import { style } from "@vanilla-extract/css";
import { colors } from "../colors.css";
import { typography } from "../typography";

export const button = style({
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",

  color: "white",
  fontFamily: typography.title,
  fontWeight: 600,
  fontSize: "0.88rem",
  textDecoration: "none",

  padding: "0.75rem 1.5rem",
  border: "none",
  borderRadius: "50px",
  backgroundColor: colors.terracota,
  cursor: "pointer",
  transition: "background-color 0.2s ease, transform 0.2s ease",

  ":hover": {
    backgroundColor: colors.terracotaDark,
    transform: "translateY(-2px)",
  },
});
