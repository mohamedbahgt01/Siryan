import Image from "next/image";
import Link from "next/link";
import {
  HiOutlineArrowRight,
  HiOutlineCalendarDays,
  HiOutlineShieldCheck,
  HiOutlineLockClosed,
} from "react-icons/hi2";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-24 pb-32 lg:pt-36 lg:pb-48 px-6">
      {/* Decorative blur blobs */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-primary-light/15 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-brand-soft-green/30 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left Column — Copy */}
        <div className="max-w-2xl">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/65 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_-4px_rgba(0,101,101,0.08),inset_0_0_0_1px_rgba(255,255,255,0.5)] mb-8">
            <span className="w-2 h-2 rounded-full bg-brand-primary animate-pulse shadow-[0_0_8px_rgba(0,101,101,0.6)]" />
            <span className="text-xs font-bold tracking-[0.05em] uppercase text-brand-muted">
              Clinical Serenity in Data Management
            </span>
          </div>

          <h1 className="text-[3rem] leading-[1.1] font-extrabold text-brand-text tracking-tight mb-6">
            The Future of{" "}
            <span className="text-brand-primary relative inline-block">
              Hospital Management
              <svg
                className="absolute -bottom-2 left-0 w-full h-3 text-brand-primary/20"
                fill="currentColor"
                preserveAspectRatio="none"
                viewBox="0 0 100 10"
              >
                <path d="M0,5 Q50,10 100,5 Q50,0 0,5 Z" />
              </svg>
            </span>
          </h1>

          <p className="text-lg leading-relaxed text-brand-muted mb-10 max-w-xl">
            Empowering hospitals and patients with a unified platform for
            bookings, consultations, and complete clinical oversight. Designed
            for clarity, built for care.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/register"
              className="font-semibold text-sm bg-brand-primary text-white px-8 py-4 rounded-xl hover:bg-brand-primary-light transition-all shadow-xl shadow-brand-primary/20 hover:shadow-brand-primary/30 hover:-translate-y-0.5 flex items-center justify-center gap-2"
            >
              Get Started
              <HiOutlineArrowRight className="w-4 h-4" />
            </Link>
            <button className="font-semibold text-sm text-brand-primary px-8 py-4 rounded-xl transition-all flex items-center justify-center gap-2 bg-white/65 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_-4px_rgba(0,101,101,0.08)] hover:bg-white/80">
              Book Appointment
              <HiOutlineCalendarDays className="w-4 h-4" />
            </button>
          </div>

          {/* Trust Badges */}
          <div className="mt-12 flex items-center gap-4 flex-wrap">
            <TrustBadge icon={<HiOutlineShieldCheck className="w-5 h-5 text-brand-primary" />} label="HIPAA Compliant" />
            <TrustBadge icon={<HiOutlineLockClosed className="w-5 h-5 text-brand-primary" />} label="Bank-grade Security" />
          </div>
        </div>

        {/* Right Column — Hero Visual */}
        <div className="relative w-full h-[500px] lg:h-[600px] rounded-2xl overflow-hidden bg-white/65 backdrop-blur-xl border border-white/80 shadow-[0_8px_32px_-4px_rgba(0,101,101,0.08),inset_0_0_0_1px_rgba(255,255,255,0.5)] p-4 hidden md:block">
          <div className="w-full h-full rounded-xl overflow-hidden relative shadow-inner">
            <Image
              src="/images/hero-dashboard.png"
              alt="Modern hospital management dashboard interface"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
          </div>

          {/* Floating Card */}
          <div className="absolute top-12 -left-6 bg-white/65 backdrop-blur-xl border border-white/80 shadow-xl p-4 rounded-xl flex items-center gap-4 animate-[bounce_6s_ease-in-out_infinite]">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-brand-primary-light to-brand-primary text-white flex items-center justify-center shadow-lg">
              <HiOutlineShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="font-semibold text-sm text-brand-text">Patient Vitals</p>
              <p className="text-xs text-brand-muted">Stable • Updated 1m ago</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2 bg-white/65 backdrop-blur-xl border border-white/80 shadow-sm px-4 py-2 rounded-lg text-sm font-semibold text-brand-muted">
      {icon}
      {label}
    </div>
  );
}
