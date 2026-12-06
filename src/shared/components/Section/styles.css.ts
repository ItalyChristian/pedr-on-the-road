import { style, styleVariants } from "@vanilla-extract/css";
import { colors } from "../../styles/colors.css";
import { flexColumnCenter } from "../../styles/grid-system.css";

export const wrapper = style([
  flexColumnCenter,
  {
    // paddingBlock: "1rem"
    padding: "1rem 2rem",
  },
]);

export const container = style({
  maxWidth: "1180px",
});

export const titleContainer = style([flexColumnCenter]);

export const title = style({
  color: colors.darkGreen,
  fontSize: "2rem",
  fontWeight: 700,
  marginBottom: "10px",
});

export const underline = style({
  width: "70px",
  height: "4px",

  margin: "0 auto",

  background: colors.terracota,
  borderRadius: "2px",
});

export const bgVariants = styleVariants({
  linen: {
    backgroundColor: colors.linen,
  },
  white: {
    backgroundColor: "white",
  },
});
