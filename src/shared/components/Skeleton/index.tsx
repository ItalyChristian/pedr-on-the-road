import type { CSSProperties } from "react";
import * as styles from "./styles.css";

interface SkeletonProps {
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
  radius?: CSSProperties["borderRadius"];
  variant?: "rect" | "circle" | "pill";
  className?: string;
  style?: CSSProperties;
}

export function Skeleton({
  width = "100%",
  height = 16,
  radius,
  variant = "rect",
  className,
  style,
}: SkeletonProps) {
  const base =
    variant === "circle"
      ? styles.skeletonCircle
      : variant === "pill"
        ? styles.skeletonPill
        : styles.skeleton;

  return (
    <div
      className={className ? `${base} ${className}` : base}
      style={{
        width,
        height,
        ...(radius !== undefined ? { borderRadius: radius } : {}),
        ...style,
      }}
      aria-hidden="true"
    />
  );
}
