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
          className="rounded-2xl border border-[#E8E2D8] bg-white/70 p-5 dark:border-white/10 dark:bg-white/[0.04]"
        >
          <h3 className="text-base font-black text-[#17283A] dark:text-white">
            {section.title}
          </h3>
          <p className="mt-2 text-sm leading-7 text-[#64748B] dark:text-slate-300">
            {section.body}
          </p>
        </section>
      ))}
    </div>
  );
}
