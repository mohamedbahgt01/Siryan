"use client";

import { useState } from "react";
import { HiOutlineChevronDown, HiOutlineQuestionMarkCircle } from "react-icons/hi2";
import { faqs } from "@/data/landing-data";
import type { FAQItem } from "@/data/landing-data";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./SectionHeader";

function FAQAccordionItem({
  item,
  open,
  onToggle,
}: {
  item: FAQItem;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <article
      className={cn(
        "overflow-hidden rounded-3xl border bg-white shadow-[0_14px_40px_rgba(23,40,58,0.06)] transition-all dark:bg-white/[0.04]",
        open
          ? "border-[var(--accent)]/30 dark:border-[var(--accent)]/50"
          : "border-[var(--border)] dark:border-white/10"
      )}
    >
      <h3>
        <button
          type="button"
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-base font-black text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-raised)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF7]  dark:hover:bg-white/5 dark:focus-visible:ring-offset-[#0B1220]"
          aria-expanded={open}
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)] dark:bg-[var(--accent)]/20 dark:text-rose-200">
              <HiOutlineQuestionMarkCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <span>{item.question}</span>
          </span>
          <HiOutlineChevronDown
            className={cn(
              "h-5 w-5 shrink-0 text-[var(--accent)] transition-transform",
              open && "rotate-180"
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <div
        className={cn(
          "grid transition-all duration-300",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-6 pl-20 text-sm leading-7 text-[var(--text-secondary)] text-[var(--text-secondary)]">
            {item.answer}
          </p>
        </div>
      </div>
    </article>
  );
}

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="relative scroll-mt-28 overflow-hidden bg-[var(--surface-raised)] px-6 py-24 dark:bg-[#0F172A]"
    >
      <div className="absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-[var(--accent)]/8 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-4xl">
        <SectionHeader eyebrow="Answers" title="Frequently Asked Questions" />

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQAccordionItem
              key={faq.question}
              item={faq}
              open={openIndex === index}
              onToggle={() =>
                setOpenIndex((current) => (current === index ? -1 : index))
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
