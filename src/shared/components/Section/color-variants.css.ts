import { styleVariants } from "@vanilla-extract/css";
import { colors } from "../../styles/colors.css";

export const bgVariants = styleVariants({
  linen: {
    backgroundColor: colors.linen,
  },
  white: {
    backgroundColor: "white",
  },
  green: {
    backgroundColor: colors.darkSky,
  },
});

export const txtVariants = styleVariants({
  green: {
    color: colors.darkSky,
  },
  white: {
    color: "white",
  },
  grey: {
    color: colors.graffiti,
  },
});
