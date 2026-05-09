"use client";

import { useEffect, useState } from "react";
import { HiOutlineArrowUp } from "react-icons/hi2";
import { cn } from "@/lib/utils";

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setIsVisible(window.scrollY > 300);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={cn(
        "fixed bottom-6 right-6 z-50 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-white shadow-[0_16px_36px_rgba(212,20,90,0.32)] transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF7] dark:bg-[var(--accent)] dark:text-white dark:shadow-[0_16px_36px_rgba(232,24,95,0.22)] dark:hover:bg-[var(--accent-hover)] dark:focus-visible:ring-[var(--accent)] dark:focus-visible:ring-offset-[#0B1220] sm:bottom-8 sm:right-8",
        isVisible
          ? "pointer-events-auto translate-y-0 scale-100 opacity-100"
          : "pointer-events-none translate-y-3 scale-90 opacity-0"
      )}
    >
      <HiOutlineArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
