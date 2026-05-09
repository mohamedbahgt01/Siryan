import Link from "next/link";
import { LandingSectionLink } from "./LandingSectionLink";
import {
  HiOutlineArchiveBox,
  HiOutlineArrowRight,
  HiOutlineCalendarDays,
  HiOutlineChatBubbleLeftRight,
  HiOutlineShieldCheck,
  HiOutlineUserGroup,
  HiOutlineVideoCamera,
} from "react-icons/hi2";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-24 pt-20 sm:pt-24 lg:pb-32 lg:pt-32">
      <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,20,90,0.16),rgba(99,66,212,0.10)_38%,transparent_68%)] blur-3xl" />
      <div className="absolute right-0 top-36 h-72 w-72 rounded-full bg-violet-200/30 blur-3xl dark:bg-violet-500/10" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_0.95fr]">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/75 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[var(--text-secondary)] shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 text-[var(--text-secondary)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_0_5px_rgba(212,20,90,0.12)]" />
            Clinical Serenity in Data Management
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight text-[var(--text-primary)] sm:text-6xl lg:text-7xl ">
            The Future of{" "}
            <span className="bg-gradient-to-r from-[#D4145A] via-[#C2185B] to-[#8B5CF6] bg-clip-text text-transparent">
              Hospital Management
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--text-secondary)] sm:text-xl text-[var(--text-secondary)]">
            Empowering hospitals and patients with a unified platform for
            bookings, consultations, and complete clinical oversight. Designed
            for clarity, built for care.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-7 py-4 text-sm font-extrabold text-white shadow-[0_20px_45px_rgba(212,20,90,0.28)] transition-all hover:-translate-y-1 hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2"
            >
              Get Started
              <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <LandingSectionLink
              sectionId="how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[var(--border)] bg-white px-7 py-4 text-sm font-extrabold text-[var(--text-primary)] shadow-[0_14px_32px_rgba(23,40,58,0.08)] transition-all hover:-translate-y-1 hover:border-[var(--accent)]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] dark:border-white/10 dark:bg-white/5 "
            >
              Book Appointment
              <HiOutlineCalendarDays className="h-4 w-4" aria-hidden="true" />
            </LandingSectionLink>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-2 gap-3 sm:flex sm:flex-wrap">
            <TrustBadge label="Secure Records" />
            <TrustBadge label="Live Operations" />
            <TrustBadge label="AI Supported" />
          </div>
        </div>

        <HeroMockup />
      </div>
    </section>
  );
}

function TrustBadge({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-[var(--border)] bg-white/75 px-4 py-2 text-sm font-bold text-[var(--text-secondary)] shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 text-[var(--text-secondary)]">
      <HiOutlineShieldCheck className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
      {label}
    </div>
  );
}

function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
      <div className="absolute -left-8 top-10 hidden h-28 w-28 rounded-[2rem] bg-[var(--accent)]/15 blur-2xl sm:block" />
      <div className="absolute -right-8 bottom-8 hidden h-36 w-36 rounded-[2rem] bg-[#8B5CF6]/15 blur-2xl sm:block" />

      <div className="relative rounded-[2rem] border border-[var(--border)] bg-[#17283A] p-4 shadow-[0_30px_80px_rgba(23,40,58,0.22)] dark:border-white/10">
        <div className="rounded-[1.5rem] bg-[#F8FAFC] p-4 dark:bg-slate-950">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                Siryan Command
              </p>
              <p className="mt-1 text-xl font-black text-[var(--text-primary)] ">
                Today&apos;s Flow
              </p>
            </div>
            <div className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-bold text-white">
              Live
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <MockCard
              icon={<HiOutlineCalendarDays className="h-5 w-5" />}
              title="Appointment"
              value="42 booked"
              detail="12 online consults"
              accent="bg-[var(--accent)]"
            />
            <MockCard
              icon={<HiOutlineUserGroup className="h-5 w-5" />}
              title="Doctors"
              value="18 available"
              detail="4 departments"
              accent="bg-[#8B5CF6]"
            />
            <MockCard
              icon={<HiOutlineArchiveBox className="h-5 w-5" />}
              title="Inventory Alert"
              value="Low stock"
              detail="Surgical gloves"
              accent="bg-amber-500"
            />
            <MockCard
              icon={<HiOutlineChatBubbleLeftRight className="h-5 w-5" />}
              title="AI Helper"
              value="Triage ready"
              detail="Patient guidance"
              accent="bg-violet-500"
            />
          </div>

          <div className="mt-4 rounded-2xl border border-[var(--border)] bg-white p-4 dark:border-white/10 dark:bg-white/5">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-bold text-[var(--text-primary)] ">
                Department load
              </p>
              <HiOutlineVideoCamera className="h-5 w-5 text-[#8B5CF6]" />
            </div>
            <div className="space-y-3">
              {[
                ["Emergency", "82%", "bg-[var(--accent)]"],
                ["Pharmacy", "64%", "bg-[#8B5CF6]"],
                ["Radiology", "48%", "bg-violet-500"],
              ].map(([label, value, color]) => (
                <div key={label}>
                  <div className="mb-1 flex justify-between text-xs font-bold text-[var(--text-secondary)] text-[var(--text-secondary)]">
                    <span>{label}</span>
                    <span>{value}</span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full ${color}`}
                      style={{ width: value }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MockCard({
  icon,
  title,
  value,
  detail,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
  detail: string;
  accent: string;
}) {
  return (
    <div className="rounded-2xl border border-[var(--border)] bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
      <div className="mb-4 flex items-center justify-between">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${accent}`}>
          {icon}
        </span>
        <span className="h-2 w-2 rounded-full bg-[#059669]" />
      </div>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-secondary)] dark:text-slate-400">
        {title}
      </p>
      <p className="mt-1 text-lg font-black text-[var(--text-primary)] ">
        {value}
      </p>
      <p className="mt-1 text-sm text-[var(--text-secondary)] text-[var(--text-secondary)]">{detail}</p>
    </div>
  );
}
