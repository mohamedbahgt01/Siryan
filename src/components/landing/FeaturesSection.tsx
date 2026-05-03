import Image from "next/image";
import Link from "next/link";
import {
  HiOutlineCalendarDays,
  HiOutlineVideoCamera,
  HiOutlineClock,
  HiOutlineCpuChip,
  HiOutlineBeaker,
  HiOutlineArchiveBox,
  HiOutlineChartBar,
} from "react-icons/hi2";

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  className?: string;
  iconColor?: string;
  iconBg?: string;
}

function FeatureCard({
  icon,
  title,
  description,
  className = "",
  iconColor = "text-brand-primary",
  iconBg = "bg-brand-primary/10",
}: FeatureCardProps) {
  return (
    <div
      className={`glass-card p-6 hover:shadow-lg transition-all duration-300 flex flex-col justify-between group ${className}`}
    >
      <div>
        <span
          className={`text-3xl ${iconColor} mb-4 p-3 ${iconBg} rounded-xl inline-flex items-center justify-center group-hover:scale-110 transition-transform`}
        >
          {icon}
        </span>
        <h3 className="text-lg font-semibold text-brand-text mb-2">{title}</h3>
        <p className="text-sm leading-relaxed text-brand-muted">{description}</p>
      </div>
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section className="py-24 px-6 relative" id="features">
      {/* Background wash */}
      <div className="absolute inset-0 bg-white/40 backdrop-blur-3xl z-0 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold text-brand-text mb-4 leading-tight">
            Unified Clinical Oversight
          </h2>
          <p className="text-lg text-brand-muted leading-relaxed">
            A comprehensive suite of tools designed to reduce cognitive load and
            streamline patient care.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 auto-rows-[240px]">
          {/* Admin Dashboard — Large Card */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 glass-card p-8 relative overflow-hidden group hover:shadow-xl transition-all duration-300">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary-light/10 rounded-full blur-[60px] group-hover:bg-brand-primary-light/20 transition-all pointer-events-none" />
            <HiOutlineChartBar className="w-10 h-10 text-brand-primary mb-6" />
            <h3 className="text-2xl font-bold text-brand-text mb-3">
              Admin Dashboard
            </h3>
            <p className="text-base text-brand-muted mb-6 max-w-md">
              Comprehensive oversight of hospital operations, staff scheduling,
              and facility utilization in real-time.
            </p>
            <div className="absolute bottom-8 left-8 right-8 h-48 bg-white/50 backdrop-blur-sm rounded-xl overflow-hidden border border-white/60 shadow-sm">
              <Image
                src="/images/features-dashboard.png"
                alt="Hospital analytics dashboard"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover opacity-90"
              />
            </div>
          </div>

          {/* Book Visits */}
          <FeatureCard
            icon={<HiOutlineCalendarDays className="w-7 h-7" />}
            title="Book Visits"
            description="Seamless appointment scheduling for patients and staff."
          />

          {/* Telehealth */}
          <FeatureCard
            icon={<HiOutlineVideoCamera className="w-7 h-7" />}
            title="Telehealth"
            description="Secure, high-definition virtual consultations."
            iconColor="text-brand-brown"
            iconBg="bg-brand-brown/10"
          />

          {/* Unified Medical History — Wide Card */}
          <div className="col-span-1 md:col-span-2 lg:col-span-2 glass-card p-6 hover:shadow-lg transition-all duration-300 flex items-center gap-6 group">
            <div className="shrink-0">
              <span className="text-4xl text-brand-primary p-5 bg-brand-primary/10 rounded-2xl inline-flex items-center justify-center group-hover:scale-110 transition-transform">
                <HiOutlineClock className="w-9 h-9" />
              </span>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-brand-text mb-2">
                Unified Medical History
              </h3>
              <p className="text-sm leading-relaxed text-brand-muted">
                Access longitudinal patient records securely. Integrates
                instantly with existing EMR systems for a complete clinical
                picture.
              </p>
            </div>
          </div>

          {/* AI Assistant */}
          <FeatureCard
            icon={<HiOutlineCpuChip className="w-7 h-7" />}
            title="AI Assistant"
            description="Intelligent triage and documentation support."
          />

          {/* Pharmacy */}
          <FeatureCard
            icon={<HiOutlineBeaker className="w-7 h-7" />}
            title="Pharmacy"
            description="Integrated e-prescriptions and medication tracking."
            iconColor="text-brand-muted"
            iconBg="bg-brand-muted/10"
          />

          {/* Inventory — Full Width Banner */}
          <div className="col-span-1 md:col-span-3 lg:col-span-4 glass-card p-8 hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row items-center justify-between gap-6 group">
            <div className="flex items-center gap-6">
              <span className="text-4xl text-brand-primary p-4 bg-brand-primary/10 rounded-2xl inline-flex items-center justify-center group-hover:scale-110 transition-transform">
                <HiOutlineArchiveBox className="w-9 h-9" />
              </span>
              <div>
                <h3 className="text-xl font-bold text-brand-text mb-1">
                  Smart Inventory Tracking
                </h3>
                <p className="text-sm text-brand-muted">
                  Automated supply chain management for medical equipment and
                  consumables.
                </p>
              </div>
            </div>
            <Link
              href="#features"
              className="font-semibold text-sm bg-white text-brand-primary hover:bg-brand-primary/5 px-8 py-3 rounded-xl transition-all border border-brand-primary/20 shadow-sm whitespace-nowrap"
            >
              Explore Modules
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
