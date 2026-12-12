import type { ReactNode } from "react";

export type HeaderLinkProps = {
  id: number;
  children: ReactNode;
  link: string;
  newTab?: boolean;
};

export type HeaderProps = {
  links: HeaderLinkProps[];
};

export type HeaderMobileProps = {
  links: HeaderLinkProps[];
  onClose: () => void;
  isOpen: boolean;
};
