import { colors } from "@/src/shared/styles/colors.css";
import { style } from "@vanilla-extract/css";
import heroBg from "./banner.avif";

export const wrapper = style({
  padding: "6.8rem 1.5rem",
  color: "white",
  textAlign: "center",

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
});

export const title = style({
  maxWidth: "800px",
  fontWeight: 800,
  fontSize: "2.6rem",
  lineHeight: 1.2,
  margin: "0 auto 18px",
});

export const description = style({
  maxWidth: " 640px",
  fontSize: "1.12rem",
  margin: "0 auto 34px",
  opacity: 0.92,
});
