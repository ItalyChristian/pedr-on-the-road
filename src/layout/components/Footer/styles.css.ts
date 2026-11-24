import { colors } from "@/src/shared/styles/colors.css";
import {
  flexCenter,
  flexColumnCenter,
} from "@/src/shared/styles/grid-system.css";
import { style } from "@vanilla-extract/css";

export const wrapper = style([
  flexColumnCenter,
  {
    gap: "0.5rem",
    paddingBlock: "2rem",

    color: colors.quillGrey,
    fontSize: "0.9rem",
    backgroundColor: colors.darkGreen,

    textAlign: "center",
  },
]);

export const links = style([flexCenter, { gap: "1rem" }]);

export const link = style({
  display: "flex",
  alignItems: "center",

  color: colors.terracota,
  textDecoration: "none",
  // margin-bottom:14px
});

export const icon = style({
  color: colors.terracota,
  fill: colors.terracota,
  fontSize: "1.5rem",
});
