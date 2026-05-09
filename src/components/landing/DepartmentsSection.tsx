import { departments } from "@/data/landing-data";
import type { DepartmentItem } from "@/data/landing-data";
import { SectionHeader } from "./SectionHeader";

function DepartmentCard({ item }: { item: DepartmentItem }) {
  const Icon = item.icon;

  return (
    <article className="group rounded-3xl border border-[var(--border)] bg-white p-5 shadow-[0_14px_36px_rgba(23,40,58,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-[#8B5CF6]/40 hover:shadow-[0_24px_60px_rgba(23,40,58,0.1)] dark:border-white/10 dark:bg-white/[0.04]">
      <div
        className={`mb-5 flex h-13 w-13 items-center justify-center rounded-2xl ${item.accentClass}`}
      >
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <h3 className="text-lg font-black text-[var(--text-primary)] ">
        {item.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)] text-[var(--text-secondary)]">
        Connected workflows, shared context, and clearer daily coordination.
      </p>
    </article>
  );
}

export function DepartmentsSection() {
  return (
    <section
      id="departments"
      className="relative scroll-mt-28 overflow-hidden bg-[var(--surface-raised)] px-6 py-24 dark:bg-[#0F172A]"
    >
      <div className="absolute right-0 top-0 h-72 w-72 rounded-full bg-[#8B5CF6]/10 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Hospital coverage"
          title="Built for Every Department"
          subtitle="Siryan connects clinical, operational, and administrative teams across the hospital."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {departments.map((department) => (
            <DepartmentCard key={department.title} item={department} />
          ))}
        </div>
      </div>
    </section>
  );
}
