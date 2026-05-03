"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import {
  HiOutlineBars3,
  HiOutlineXMark,
} from "react-icons/hi2";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it Works", href: "#how-it-works" },
  { label: "Departments", href: "#departments" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      className="fixed top-0 w-full z-50 bg-white/75 backdrop-blur-[20px] border-b border-white/60 shadow-sm shadow-teal-900/5"
    >
      <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-brand-primary tracking-tight flex items-center gap-2.5"
        >
          <Image
            src="/images/siryan-icon.svg"
            alt="Siryan"
            width={28}
            height={28}
            className="shrink-0"
            priority
          />
          Siryan
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1 text-sm font-semibold">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-brand-muted hover:text-brand-primary transition-colors hover:bg-brand-primary/5 rounded-lg px-3 py-1.5"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA Buttons */}
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="hidden md:block font-semibold text-sm text-brand-primary hover:bg-brand-primary/5 px-5 py-2.5 rounded-full transition-colors border border-transparent hover:border-brand-primary/20"
          >
            Login
          </Link>
          <Link
            href="/register"
            className="font-semibold text-sm bg-brand-primary text-white px-7 py-2.5 rounded-full hover:bg-brand-primary-light transition-colors shadow-lg shadow-brand-primary/20"
          >
            Get Started
          </Link>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-brand-surface transition-colors"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <HiOutlineXMark className="w-6 h-6" />
            ) : (
              <HiOutlineBars3 className="w-6 h-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 bg-white/90 backdrop-blur-xl border-t border-white/50",
          mobileOpen ? "max-h-80 py-4" : "max-h-0 py-0"
        )}
      >
        <nav className="flex flex-col px-6 gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-brand-muted hover:text-brand-primary hover:bg-brand-primary/5 rounded-lg px-3 py-2.5 font-medium transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
