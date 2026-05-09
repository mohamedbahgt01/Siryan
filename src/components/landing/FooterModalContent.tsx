import type { FooterModalContent as FooterModalContentType } from "@/types/footer-modal";

export function FooterModalContent({
  content,
}: {
  content: FooterModalContentType;
}) {
  return (
    <div className="space-y-5">
      {content.sections.map((section) => (
        <section
          key={section.title}
          className="rounded-2xl border border-[var(--border)] bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.04]"
        >
          <h3 className="text-base font-black text-[var(--text-primary)] ">
            {section.title}
          </h3>
          <p className="mt-2 text-sm leading-7 text-[var(--text-secondary)] text-[var(--text-secondary)]">
            {section.body}
          </p>
        </section>
      ))}
    </div>
  );
}
