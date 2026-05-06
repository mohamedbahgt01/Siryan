"use client";

import { useEffect, useId, useRef } from "react";
import { HiOutlineXMark } from "react-icons/hi2";
import { footerModalContent } from "@/data/footer-modal-data";
import type { FooterModalType } from "@/types/footer-modal";
import { FooterModalContent } from "./FooterModalContent";
import { SupportContactForm } from "./SupportContactForm";

interface FooterModalProps {
  activeModal: FooterModalType | null;
  onClose: () => void;
}

const supportContent = {
  title: "Contact Support",
  subtitle: "Get help with your Siryan account, platform access, or technical issues.",
};

export function FooterModal({ activeModal, onClose }: FooterModalProps) {
  const titleId = useId();
  const subtitleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activeModal) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeModal, onClose]);

  if (!activeModal) {
    return null;
  }

  const isSupport = activeModal === "support";
  const title = isSupport ? supportContent.title : footerModalContent[activeModal].title;
  const subtitle = isSupport
    ? supportContent.subtitle
    : footerModalContent[activeModal].subtitle;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6"
      role="presentation"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[#07111F]/75 backdrop-blur-sm"
        aria-label="Close modal overlay"
        onClick={onClose}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitleId}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-[1.75rem] border border-[#E8E2D8] bg-white shadow-[0_30px_100px_rgba(7,17,31,0.35)] dark:border-white/10 dark:bg-[#0F172A]"
      >
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#D4145A] via-[#00A6A6] to-cyan-300" />

        <div className="flex items-start justify-between gap-4 border-b border-[#E8E2D8] bg-[#FFFDF7] px-6 py-5 dark:border-white/10 dark:bg-[#111C2E] sm:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[#D4145A]">
              Siryan
            </p>
            <h2
              id={titleId}
              className="mt-2 text-2xl font-black tracking-tight text-[#17283A] dark:text-white"
            >
              {title}
            </h2>
            <p
              id={subtitleId}
              className="mt-2 max-w-2xl text-sm leading-6 text-[#64748B] dark:text-slate-300"
            >
              {subtitle}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-2 text-[#64748B] transition hover:bg-white hover:text-[#17283A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A] dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white"
          >
            <HiOutlineXMark className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto px-6 py-6 sm:px-8">
          {isSupport ? (
            <SupportContent />
          ) : (
            <FooterModalContent content={footerModalContent[activeModal]} />
          )}
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-[#E8E2D8] bg-[#FFFDF7] px-6 py-5 dark:border-white/10 dark:bg-[#111C2E] sm:flex-row sm:justify-end sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-2xl border border-[#E8E2D8] bg-white px-5 py-3 text-sm font-black text-[#17283A] transition hover:border-[#00A6A6]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A6A6] dark:border-white/10 dark:bg-white/5 dark:text-white"
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-2xl bg-[#D4145A] px-5 py-3 text-sm font-black text-white shadow-[0_16px_36px_rgba(212,20,90,0.24)] transition hover:bg-[#A9154D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

function SupportContent() {
  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {[
          ["Support Email", "support@siryan.com"],
          ["Website", "www.siryan.com"],
          ["Phone", "+2214772479"],
          ["Support Hours", "Sunday to Thursday, 9:00 AM  6:00 PM"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-[#E8E2D8] bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[#D4145A]">
              {label}
            </p>
            <p className="mt-2 text-sm font-bold text-[#17283A] dark:text-white">
              {value}
            </p>
          </div>
        ))}
      </div>

      <SupportContactForm />
    </div>
  );
}
