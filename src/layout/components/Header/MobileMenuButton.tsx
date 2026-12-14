"use client";

import { Menu } from "lucide-react";
import { buttonBurger, icon } from "./mobile.css";
import { useMobileSectionIconColor } from "./useMobileSectionIconColor";

export const MobileMenuButton = () => {
  const iconColor = useMobileSectionIconColor();

  return (
    <button
      type="button"
      className={buttonBurger}
      aria-label="Abrir menu"
      popoverTarget="mobile-menu"
      popoverTargetAction="show"
    >
      <Menu className={icon} aria-hidden="true" stroke={iconColor} />
    </button>
  );
};
