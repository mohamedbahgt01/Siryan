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
      <div className="absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,20,90,0.16),rgba(0,166,166,0.12)_38%,transparent_68%)] blur-3xl" />
      <div className="absolute right-0 top-36 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl dark:bg-cyan-500/10" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 lg:grid-cols-[1fr_0.95fr]">
        <div className="max-w-3xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E8E2D8] bg-white/75 px-4 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-[#64748B] shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
            <span className="h-2 w-2 rounded-full bg-[#00A6A6] shadow-[0_0_0_5px_rgba(0,166,166,0.12)]" />
            Clinical Serenity in Data Management
          </div>

          <h1 className="max-w-4xl text-5xl font-black leading-[1.02] tracking-tight text-[#17283A] sm:text-6xl lg:text-7xl dark:text-white">
            The Future of{" "}
            <span className="bg-gradient-to-r from-[#D4145A] via-[#C2185B] to-[#00A6A6] bg-clip-text text-transparent">
              Hospital Management
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-[#64748B] sm:text-xl dark:text-slate-300">
            Empowering hospitals and patients with a unified platform for
            bookings, consultations, and complete clinical oversight. Designed
            for clarity, built for care.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#D4145A] px-7 py-4 text-sm font-extrabold text-white shadow-[0_20px_45px_rgba(212,20,90,0.28)] transition-all hover:-translate-y-1 hover:bg-[#A9154D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4145A] focus-visible:ring-offset-2"
            >
              Get Started
              <HiOutlineArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <LandingSectionLink
              sectionId="how-it-works"
              className="inline-flex items-center justify-center gap-2 rounded-2xl border border-[#E8E2D8] bg-white px-7 py-4 text-sm font-extrabold text-[#17283A] shadow-[0_14px_32px_rgba(23,40,58,0.08)] transition-all hover:-translate-y-1 hover:border-[#00A6A6]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00A6A6] dark:border-white/10 dark:bg-white/5 dark:text-white"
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
    <div className="flex items-center gap-2 rounded-full border border-[#E8E2D8] bg-white/75 px-4 py-2 text-sm font-bold text-[#64748B] shadow-sm backdrop-blur dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
      <HiOutlineShieldCheck className="h-4 w-4 text-[#00A6A6]" aria-hidden="true" />
      {label}
    </div>
  );
}

function HeroMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[560px] lg:ml-auto">
      <div className="absolute -left-8 top-10 hidden h-28 w-28 rounded-[2rem] bg-[#D4145A]/15 blur-2xl sm:block" />
      <div className="absolute -right-8 bottom-8 hidden h-36 w-36 rounded-[2rem] bg-[#00A6A6]/20 blur-2xl sm:block" />

      <div className="relative rounded-[2rem] border border-[#E8E2D8] bg-[#17283A] p-4 shadow-[0_30px_80px_rgba(23,40,58,0.22)] dark:border-white/10">
        <div className="rounded-[1.5rem] bg-[#F8FAFC] p-4 dark:bg-slate-950">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#64748B]">
                Siryan Command
              </p>
              <p className="mt-1 text-xl font-black text-[#17283A] dark:text-white">
                Today&apos;s Flow
              </p>
            </div>
            <div className="rounded-full bg-[#D4145A] px-3 py-1 text-xs font-bold text-white">
              Live
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <MockCard
              icon={<HiOutlineCalendarDays className="h-5 w-5" />}
              title="Appointment"
              value="42 booked"
              detail="12 online consults"
              accent="bg-[#D4145A]"
            />
            <MockCard
              icon={<HiOutlineUserGroup className="h-5 w-5" />}
              title="Doctors"
              value="18 available"
              detail="4 departments"
              accent="bg-[#00A6A6]"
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

          <div className="mt-4 rounded-2xl border border-[#E8E2D8] bg-white p-4 dark:border-white/10 dark:bg-white/5">
            <div className="mb-3 flex items-center justify-between">
              <p className="font-bold text-[#17283A] dark:text-white">
                Department load
              </p>
              <HiOutlineVideoCamera className="h-5 w-5 text-[#00A6A6]" />
            </div>
            <div className="space-y-3">
              {[
                ["Emergency", "82%", "bg-[#D4145A]"],
                ["Pharmacy", "64%", "bg-[#00A6A6]"],
                ["Radiology", "48%", "bg-violet-500"],
              ].map(([label, value, color]) => (
                <div key={label}>
                  <div className="mb-1 flex justify-between text-xs font-bold text-[#64748B] dark:text-slate-300">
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
    <div className="rounded-2xl border border-[#E8E2D8] bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/5">
      <div className="mb-4 flex items-center justify-between">
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl text-white ${accent}`}>
          {icon}
        </span>
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
      </div>
      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#64748B] dark:text-slate-400">
        {title}
      </p>
      <p className="mt-1 text-lg font-black text-[#17283A] dark:text-white">
        {value}
      </p>
      <p className="mt-1 text-sm text-[#64748B] dark:text-slate-300">{detail}</p>
    </div>
  );
}
