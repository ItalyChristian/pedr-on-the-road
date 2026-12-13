import { createGlobalTheme } from "@vanilla-extract/css";

export const colors = createGlobalTheme(":root", {
  green: "#3D5A4C",
  darkGreen: "#2a3f35",
  linen: "#f4efe6", // bege
  terracota: "#ff8716",
  darkOrange: "#A8542F",
  graffiti: "#2b2b2b",
  smokeyGrey: "#6b6b6b",

  platinum: "#E8E8E8",
  quillGrey: "#cfd8d2", // cinza quase branco
});

export type Colors = typeof colors;
