"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import type { FooterModalType } from "@/types/footer-modal";
import { FooterModal } from "./FooterModal";

const legalLinks: { label: string; modal: FooterModalType }[] = [
  { label: "Privacy Policy", modal: "privacy" },
  { label: "Terms of Service", modal: "terms" },
  { label: "HIPAA Compliance", modal: "hipaa" },
];

const supportLinks: { label: string; modal: FooterModalType }[] = [
  { label: "Contact Support", modal: "support" },
  { label: "Security", modal: "security" },
];

export function Footer() {
  const [activeModal, setActiveModal] = useState<FooterModalType | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  function openModal(
    modal: FooterModalType,
    trigger: HTMLButtonElement | null
  ) {
    triggerRef.current = trigger;
    setActiveModal(modal);
  }

  function closeModal() {
    setActiveModal(null);
    window.setTimeout(() => triggerRef.current?.focus(), 0);
  }

  return (
    <footer className="border-t border-[var(--border)] bg-[#17283A] px-6 py-16 text-white dark:border-white/10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 text-sm md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="mb-5 flex items-center gap-2.5 text-2xl font-black">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
              <Image
                src="/images/siryan-icon.svg"
                alt="Siryan"
                width={28}
                height={28}
                className="shrink-0"
              />
            </span>
            Siryan
          </div>
          <p className="max-w-sm leading-7 text-slate-300">
            &copy; {new Date().getFullYear()} Siryan Healthcare. Clinical Serenity in
            Data Management.
          </p>
        </div>

        <FooterLinkGroup title="Legal" links={legalLinks} onOpen={openModal} />
        <FooterLinkGroup title="Support" links={supportLinks} onOpen={openModal} />
      </div>

      <FooterModal activeModal={activeModal} onClose={closeModal} />
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
  onOpen,
}: {
  title: string;
  links: { label: string; modal: FooterModalType }[];
  onOpen: (modal: FooterModalType, trigger: HTMLButtonElement | null) => void;
}) {
  return (
    <div>
      <h4 className="mb-6 text-base font-black text-white">{title}</h4>
      <ul className="space-y-4">
        {links.map((item) => (
          <li key={item.modal}>
            <button
              type="button"
              onClick={(event) => onOpen(item.modal, event.currentTarget)}
              className="text-left font-semibold text-slate-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-4 focus-visible:ring-offset-[#17283A]"
            >
              {item.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
