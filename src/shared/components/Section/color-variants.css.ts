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
    backgroundColor: colors.darkGreen,
  },
});

export const txtVariants = styleVariants({
  green: {
    color: colors.darkGreen,
  },
  white: {
    color: "white",
  },
  grey: {
    color: colors.graffiti,
  },
});
