"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { HiOutlineBars3, HiOutlineXMark } from "react-icons/hi2";
import { useSectionNavigation } from "./useSectionNavigation";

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
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-[#E8E2D8]/80 bg-[#FFFDF7]/85 px-4 py-3 shadow-[0_18px_60px_rgba(23,40,58,0.08)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#0B1220]/85 dark:shadow-black/30">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-xl font-black tracking-tight text-[#17283A] dark:text-white"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-[#E8E2D8] dark:bg-slate-900 dark:ring-white/10">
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

        <nav className="hidden items-center gap-1 rounded-full bg-white/55 p-1 text-sm font-bold shadow-inner ring-1 ring-[#E8E2D8]/70 md:flex dark:bg-white/5 dark:ring-white/10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) =>
                handleSectionNavigation(link.sectionId, event)
              }
              className="rounded-full px-4 py-2 text-[#64748B] transition-all hover:bg-white hover:text-[#17283A] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/login"
            className="hidden rounded-full px-5 py-2.5 text-sm font-bold text-[#17283A] transition-colors hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A] md:block dark:text-white dark:hover:bg-white/10"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="rounded-full bg-[#D4145A] px-5 py-2.5 text-sm font-bold text-white shadow-[0_14px_32px_rgba(212,20,90,0.28)] transition-all hover:-translate-y-0.5 hover:bg-[#A9154D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF7] sm:px-6"
          >
            Get Started
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-full p-2 text-[#17283A] transition-colors hover:bg-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A] md:hidden dark:text-white dark:hover:bg-white/10"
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
          "mx-auto mt-2 max-w-7xl overflow-hidden rounded-2xl border border-[#E8E2D8]/80 bg-[#FFFDF7]/95 shadow-[0_18px_60px_rgba(23,40,58,0.1)] backdrop-blur-2xl transition-all duration-300 md:hidden dark:border-white/10 dark:bg-[#0B1220]/95",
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
              className="rounded-xl px-4 py-3 text-sm font-bold text-[#64748B] transition-colors hover:bg-white hover:text-[#17283A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
