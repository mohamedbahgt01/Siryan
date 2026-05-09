"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import { useSectionNavigation } from "./useSectionNavigation";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const NAV_LINKS = [
  { label: "Features", sectionId: "features", href: "/#features" },
  { label: "How it Works", sectionId: "how-it-works", href: "/#how-it-works" },
  { label: "Departments", sectionId: "departments", href: "/#departments" },
  { label: "Testimonials", sectionId: "testimonials", href: "/#testimonials" },
  { label: "FAQ", sectionId: "faq", href: "/#faq" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { handleSectionNavigation } = useSectionNavigation();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface-overlay)] px-4 py-3 shadow-[0_18px_60px_rgba(23,40,58,0.08)] backdrop-blur-2xl">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-black tracking-tight text-[var(--text-primary)] "
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-[var(--border)]">
            <Image
              src="/images/siryan-icon.svg"
              alt="Siryan"
              width={26}
              height={26}
              className="shrink-0"
              priority
            />
          </span>
          Siryan
        </Link>

        <nav className="hidden items-center gap-1 rounded-full bg-[var(--surface-overlay)] p-1 text-sm font-bold shadow-inner ring-1 ring-[var(--border)] md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) =>
                handleSectionNavigation(link.sectionId, event)
              }
              className="rounded-full px-4 py-2 text-[var(--text-secondary)] transition-all hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Link
            href="/login"
            className="hidden rounded-full px-5 py-2.5 text-sm font-bold text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] md:block"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-bold text-white shadow-[0_14px_32px_rgba(212,20,90,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)] sm:px-6"
          >
            Get Started
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-full p-2 text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] md:hidden"
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <HiOutlineXMark className="h-6 w-6" />
            ) : (
              <HiOutlineBars3 className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/95 shadow-[0_18px_60px_rgba(23,40,58,0.1)] backdrop-blur-2xl transition-all duration-300 md:hidden",
          mobileOpen ? "max-h-96 py-3" : "max-h-0 border-transparent py-0"
        )}
      >
        <nav className="flex flex-col gap-1 px-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => {
                setMobileOpen(false);
                handleSectionNavigation(link.sectionId, event);
              }}
              className="rounded-xl px-4 py-3 text-sm font-bold text-[var(--text-secondary)] transition-colors hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
