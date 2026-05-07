"use client";

import type { MouseEvent } from "react";
import { usePathname, useRouter } from "next/navigation";

export function scrollToLandingSection(sectionId: string, behavior: ScrollBehavior = "smooth") {
  const target = document.getElementById(sectionId);

  if (!target) {
    return;
  }

  target.scrollIntoView({ behavior, block: "start" });
}

export function useSectionNavigation() {
  const pathname = usePathname();
  const router = useRouter();

  function handleSectionNavigation(
    sectionId: string,
    event?: MouseEvent<HTMLAnchorElement>
  ) {
    event?.preventDefault();

    if (pathname === "/") {
      scrollToLandingSection(sectionId);
      window.history.replaceState(window.history.state, "", "/");
      return;
    }

    router.push(`/?section=${encodeURIComponent(sectionId)}`, { scroll: false });
  }

  return { handleSectionNavigation };
}
