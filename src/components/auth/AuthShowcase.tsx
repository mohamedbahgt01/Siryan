import Image from "next/image";

/**
 * Left-side visual showcase panel for auth pages.
 * Shows the brand identity, tagline, and a background image.
 * Hidden on mobile — only rendered on lg+ breakpoints.
 */
export function AuthShowcase() {
  return (
    <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-[var(--surface)]">
      {/* Background Image */}
      <Image
        src="/images/register-bg.png"
        alt="Modern hospital corridor"
        fill
        sizes="50vw"
        className="object-cover opacity-80 mix-blend-multiply"
        priority
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[var(--primary)]/30 to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-between p-12 w-full h-full">
        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <Image
            src="/images/siryan-icon.svg"
            alt="Siryan"
            width={36}
            height={36}
          />
          <span className="text-2xl font-semibold text-[var(--text-primary)]">Siryan</span>
        </div>

        {/* Tagline */}
        <div className="max-w-lg">
          <h1 className="text-[2.5rem] leading-[1.2] font-bold text-[var(--text-primary)] mb-6">
            Clinical Serenity in Data Management.
          </h1>
          <p className="text-lg leading-relaxed text-[var(--text-secondary)]">
            Join Siryan to experience a secure, intuitive platform designed to
            streamline medical workflows and elevate patient care.
          </p>
        </div>
      </div>
    </div>
  );
}
