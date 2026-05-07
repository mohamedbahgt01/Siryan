"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { useSectionNavigation } from "./useSectionNavigation";

interface LandingSectionLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> {
  sectionId: string;
  children: ReactNode;
}

export function LandingSectionLink({
  sectionId,
  children,
  ...props
}: LandingSectionLinkProps) {
  const { handleSectionNavigation } = useSectionNavigation();

  return (
    <a
      href={`/#${sectionId}`}
      onClick={(event) => handleSectionNavigation(sectionId, event)}
      {...props}
    >
      {children}
    </a>
  );
}
