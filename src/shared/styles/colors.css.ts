import { createGlobalTheme } from "@vanilla-extract/css";

export const colors = createGlobalTheme(":root", {
  sky: "#2596be", // #2596be azul claro // #3D5A4C
  darkSky: "#124B60", // 2a3f35
  softSky: "#00b3ee1e",

  linen: "#f4efe6", // bege
  terracota: "#9A3412",
  darkOrange: "#A8542F",
  graffiti: "#2b2b2b",
  smokeyGrey: "#6b6b6b",

  platinum: "#E8E8E8",
  iron: "#cfd8d2", // cinza quase branco
  quillGrey: "#dcd3c4",

  accentGreen: "#25D366",
  red: "#dc2626",
  blue: "#1e40af",
});

export type Colors = typeof colors;
