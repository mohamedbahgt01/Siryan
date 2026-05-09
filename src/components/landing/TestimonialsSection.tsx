import { testimonials } from "@/data/landing-data";
import type { TestimonialItem } from "@/data/landing-data";
import { SectionHeader } from "./SectionHeader";

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-[var(--border)] bg-white p-7 shadow-[0_18px_50px_rgba(23,40,58,0.07)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_26px_70px_rgba(23,40,58,0.12)] dark:border-white/10 dark:bg-white/[0.04]">
      <div className="absolute right-6 top-3 text-7xl font-black leading-none text-[var(--accent)]/10">
        &quot;
      </div>
      <div className="relative mb-7 flex items-center gap-4">
        <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4145A] to-[#8B5CF6] text-sm font-black text-white shadow-lg">
          {item.initials}
        </div>
        <div>
          <p className="text-sm font-black text-[var(--text-primary)] ">
            {item.role}
          </p>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--text-secondary)] dark:text-slate-400">
            Healthcare Team
          </p>
        </div>
      </div>
      <blockquote className="relative flex-1 text-base leading-8 text-[var(--text-secondary)] text-[var(--text-secondary)]">
        &quot;{item.quote}&quot;
      </blockquote>
    </article>
  );
}

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="scroll-mt-28 px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Team confidence"
          title="Trusted by Healthcare Teams"
          subtitle="Designed to make hospital operations clearer, faster, and more reliable."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.role} item={testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
