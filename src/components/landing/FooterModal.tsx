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
        className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden rounded-[1.75rem] border border-[var(--border)] bg-white shadow-[0_30px_100px_rgba(7,17,31,0.35)] dark:border-white/10 dark:bg-[#0F172A]"
      >
        <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#D4145A] via-[#A9154D] to-[#8B5CF6]" />

        <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--surface)] px-6 py-5 dark:border-white/10 dark:bg-[#111C2E] sm:px-8">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-[var(--accent)]">
              Siryan
            </p>
            <h2
              id={titleId}
              className="mt-2 text-2xl font-black tracking-tight text-[var(--text-primary)] "
            >
              {title}
            </h2>
            <p
              id={subtitleId}
              className="mt-2 max-w-2xl text-sm leading-6 text-[var(--text-secondary)] text-[var(--text-secondary)]"
            >
              {subtitle}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-full p-2 text-[var(--text-secondary)] transition hover:bg-white hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] text-[var(--text-secondary)] hover:bg-[var(--surface-raised)] hover:text-[var(--text-primary)]"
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

        <div className="flex flex-col-reverse gap-3 border-t border-[var(--border)] bg-[var(--surface)] px-6 py-5 dark:border-white/10 dark:bg-[#111C2E] sm:flex-row sm:justify-end sm:px-8">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-2xl border border-[var(--border)] bg-white px-5 py-3 text-sm font-black text-[var(--text-primary)] transition hover:border-[var(--accent)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:border-white/10 dark:bg-white/5 "
          >
            Back to Home
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center rounded-2xl bg-[var(--accent)] px-5 py-3 text-sm font-black text-white shadow-[0_16px_36px_rgba(212,20,90,0.24)] transition hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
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
            className="rounded-2xl border border-[var(--border)] bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.04]"
          >
            <p className="text-xs font-black uppercase tracking-[0.18em] text-[var(--accent)]">
              {label}
            </p>
            <p className="mt-2 text-sm font-bold text-[var(--text-primary)] ">
              {value}
            </p>
          </div>
        ))}
      </div>

      <SupportContactForm />
    </div>
  );
}
