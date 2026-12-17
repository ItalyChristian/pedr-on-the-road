import { keyframes, style } from "@vanilla-extract/css";

const pulse = keyframes({
  "0%, 100%": { opacity: 1 },
  "50%": { opacity: 0.45 },
});

export const skeleton = style({
  background: "#e6ddcf",
  borderRadius: 8,
  animation: `${pulse} 1.6s ease-in-out infinite`,
});

export const skeletonCircle = style([
  skeleton,
  {
    borderRadius: "50%",
  },
]);

export const skeletonPill = style([
  skeleton,
  {
    borderRadius: 50,
  },
]);

export const srOnly = style({
  width: 1,
  height: 1,

  position: "absolute",
  padding: 0,
  margin: -1,

  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
});
