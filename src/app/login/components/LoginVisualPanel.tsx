import Image from "next/image";
import {
  HiOutlineShieldCheck,
  HiOutlineBolt,
  HiOutlineCloudArrowUp,
} from "react-icons/hi2";
import { AuthBrand } from "./AuthBrand";

const FEATURE_CHIPS = [
  { icon: <HiOutlineShieldCheck className="w-[18px] h-[18px] text-brand-primary" />, label: "HIPAA Compliant" },
  { icon: <HiOutlineBolt className="w-[18px] h-[18px] text-brand-primary" />, label: "Real-time Sync" },
  { icon: <HiOutlineCloudArrowUp className="w-[18px] h-[18px] text-brand-primary" />, label: "Secure Cloud" },
] as const;

/**
 * Left-side visual panel for the login page.
 * Shows abstract gradient blobs, a background image, brand mark,
 * tagline copy, and feature chips.
 */
export function LoginVisualPanel() {
  return (
    <div className="hidden lg:flex lg:w-1/2 relative bg-brand-surface flex-col justify-between p-12 overflow-hidden">
      {/* Abstract background blobs */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-primary-light/10 rounded-full blur-[100px] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-soft-green/20 rounded-full blur-[80px] -translate-x-1/4 translate-y-1/4" />
        <Image
          src="/images/login-bg.png"
          alt="Medical setting"
          fill
          sizes="50vw"
          className="object-cover mix-blend-overlay opacity-30"
          priority
        />
      </div>

      {/* Brand Anchor */}
      <div className="relative z-10">
        <AuthBrand size="md" />
      </div>

      {/* Value Proposition */}
      <div className="relative z-10 max-w-md mt-auto">
        <h2 className="text-[2.5rem] leading-[1.2] font-bold text-brand-text mb-6">
          Clinical Serenity in <br />
          Data Management.
        </h2>
        <p className="text-lg leading-relaxed text-brand-muted mb-12">
          Experience a secure, intuitive platform designed to streamline medical
          workflows and elevate patient care.
        </p>

        {/* Feature Chips */}
        <div className="flex flex-wrap gap-3">
          {FEATURE_CHIPS.map((chip) => (
            <div
              key={chip.label}
              className="flex items-center gap-2 bg-white/60 backdrop-blur-md px-4 py-2 rounded-full border border-white/20"
            >
              {chip.icon}
              <span className="text-sm font-semibold tracking-[0.02em] text-brand-muted">
                {chip.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
