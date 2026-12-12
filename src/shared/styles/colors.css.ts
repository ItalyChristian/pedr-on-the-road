import { createGlobalTheme } from "@vanilla-extract/css";

export const colors = createGlobalTheme(":root", {
  green: "#3D5A4C",
  darkGreen: "#2a3f35",
  linen: "#f4efe6", // bege
  terracota: "#c1663f",
  terracotaDark: "#A8542F",
  graffiti: "#2b2b2b",
  smokeyGrey: "#6b6b6b",
  quillGrey: "#cfd8d2", // cinza quase branco
});

export type Colors = typeof colors;
