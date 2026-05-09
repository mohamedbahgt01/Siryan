import { features } from "@/data/landing-data";
import type { FeatureItem } from "@/data/landing-data";
import { LandingSectionLink } from "./LandingSectionLink";
import { SectionHeader } from "./SectionHeader";

function FeatureCard({ item, index }: { item: FeatureItem; index: number }) {
  const Icon = item.icon;

  return (
    <article className="group relative overflow-hidden rounded-3xl border border-[var(--border)] bg-white p-6 shadow-[0_18px_50px_rgba(23,40,58,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(23,40,58,0.12)] dark:border-white/10 dark:bg-white/[0.04]">
      <div
        className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${item.accentClass}`}
      />
      <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[var(--accent)]/5 blur-2xl transition-opacity group-hover:opacity-100 dark:bg-[var(--accent)]/8" />
      <div className="relative">
        <div className="mb-7 flex items-center justify-between">
          <span
            className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accentClass} text-white shadow-lg`}
          >
            <Icon className="h-7 w-7" aria-hidden="true" />
          </span>
          <span className="text-sm font-black text-slate-200 /10">
            0{index + 1}
          </span>
        </div>
        <h3 className="text-xl font-black text-[var(--text-primary)] ">
          {item.title}
        </h3>
        <p className="mt-3 text-sm leading-7 text-[var(--text-secondary)] text-[var(--text-secondary)]">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export function FeaturesSection() {
  return (
    <section
      className="relative scroll-mt-28 overflow-hidden px-6 py-24"
      id="features"
    >
      <div className="absolute inset-0 bg-[var(--surface-raised)] dark:bg-[#0F172A]" />
      <div className="absolute left-0 top-16 h-80 w-80 rounded-full bg-[var(--accent)]/8 blur-3xl" />
      <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#8B5CF6]/8 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Platform modules"
          title="Powerful Features for Modern Healthcare"
          subtitle="Everything your hospital needs to manage operations, patients, departments, and resources in one intelligent platform."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} item={feature} index={index} />
          ))}
        </div>

        <div className="mt-8 overflow-hidden rounded-3xl bg-[#17283A] p-6 shadow-[0_24px_70px_rgba(23,40,58,0.18)] sm:p-8 dark:bg-white">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--accent)]/80 dark:text-[var(--accent)]">
                Operations view
              </p>
              <h3 className="mt-3 text-2xl font-black text-white dark:text-[var(--text-primary)]">
                One connected workspace from booking to supply chain.
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 dark:text-[var(--text-secondary)]">
                Siryan brings patient flow, department activity, pharmacy
                movement, and administrative oversight into a focused daily
                command center.
              </p>
            </div>
            <LandingSectionLink
              sectionId="how-it-works"
              className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-[var(--accent)] px-6 py-3 text-sm font-extrabold text-white shadow-[0_16px_36px_rgba(212,20,90,0.32)] transition-all hover:-translate-y-0.5 hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              Explore Workflow
            </LandingSectionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
