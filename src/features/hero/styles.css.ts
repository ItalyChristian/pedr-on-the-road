import { mediaQueries } from "@/src/shared/styles/breakpoints";
import { colors } from "@/src/shared/styles/colors.css";
import {
  flexCenter,
  flexColumnCenter,
} from "@/src/shared/styles/grid-system.css";
import { style } from "@vanilla-extract/css";
import heroBg from "./banner.avif";

export const wrapper = style({
  paddingTop: "10rem",
  paddingBottom: "5rem",

  backgroundImage: `
    linear-gradient(
      color-mix(in srgb, ${colors.darkGreen} 78%, transparent),
      color-mix(in srgb, ${colors.darkGreen} 78%, transparent)
    ),
     url('${heroBg.src}')
  `,
  backgroundPosition: "center",
  backgroundSize: "cover",
  backgroundRepeat: "no-repeat",

  "@media": {
    [mediaQueries.smartphone]: {
      backgroundAttachment: "fixed",
    },
  },
});

export const content = style([
  flexColumnCenter,
  { gap: "1rem", textAlign: "center" },
]);

export const title = style({
  maxWidth: "800px",

  color: "white",
  fontWeight: 800,
  fontSize: "2.6rem",
  lineHeight: 1.2,

  "@media": {
    [mediaQueries.smartphone]: {
      paddingInline: "0.5rem",
    },
  },
});

export const description = style({
  maxWidth: " 640px",

  color: "white",
  fontSize: "1.12rem",
  opacity: 0.92,
});

export const buttonsContainer = style([
  flexCenter,
  {
    gap: "1rem",

    "@media": {
      [mediaQueries.smartphone]: {
        flexDirection: "column",
      },
    },
  },
]);
