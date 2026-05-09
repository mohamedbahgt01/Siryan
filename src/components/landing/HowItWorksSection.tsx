import { steps } from "@/data/landing-data";
import type { StepItem } from "@/data/landing-data";
import { SectionHeader } from "./SectionHeader";

function StepCard({ item }: { item: StepItem }) {
  const Icon = item.icon;

  return (
    <article className="relative rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_18px_50px_rgba(23,40,58,0.07)] dark:border-white/10 dark:bg-white/[0.04]">
      <div className="mb-6 flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#17283A] text-sm font-black text-white shadow-lg dark:bg-white dark:text-[var(--text-primary)]">
          {item.step}
        </span>
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--accent)]/10 text-[var(--accent)] dark:bg-[var(--accent)]/20 dark:text-rose-200">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
      </div>
      <h3 className="text-lg font-black text-[var(--text-primary)] ">
        {item.title}
      </h3>
      <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] text-[var(--text-secondary)]">
        {item.description}
      </p>
    </article>
  );
}

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative scroll-mt-28 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Connected workflow"
          title="How Siryan Works"
          subtitle="A connected workflow from patient booking to clinical follow-up."
        />

        <div className="relative">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent xl:block" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step) => (
              <StepCard key={step.step} item={step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
