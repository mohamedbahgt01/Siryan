"use client";

import { useEffect } from "react";
import { scrollToLandingSection } from "./useSectionNavigation";

export function LandingScrollHandler() {
  useEffect(() => {
    const previousScrollRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";

    const params = new URLSearchParams(window.location.search);
    const sectionId =
      params.get("section") || window.location.hash.replace(/^#/, "");

    if (sectionId) {
      window.setTimeout(() => {
        scrollToLandingSection(sectionId);
        window.history.replaceState(window.history.state, "", "/");
      }, 0);
    } else {
      window.setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }, 0);
    }

    return () => {
      window.history.scrollRestoration = previousScrollRestoration;
    };
  }, []);

  return null;
}
