"use client";

import { Slot } from "@radix-ui/react-slot";
import { forwardRef } from "react";
import * as styles from "./styles.css";
import type { ButtonProps } from "./types";

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "primary",
      size = "md",
      asChild = false,
      className,
      children,
      type,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : (type ?? "button")}
        className={[
          styles.base,
          styles.variant[variant],
          styles.size[size],
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        {...props}
      >
        {children}
      </Comp>
    );
  },
);

Button.displayName = "Button";
