import Image from "next/image";
import Link from "next/link";

/**
 * Centered brand mark for standalone auth pages.
 * Shows the Siryan icon, brand name, and tagline.
 */
export function AuthBrand() {
  return (
    <div className="text-center mb-8">
      <Link href="/" className="inline-flex flex-col items-center gap-3">
        <Image
          src="/images/siryan-icon.svg"
          alt="Siryan"
          width={44}
          height={44}
          priority
        />
        <h1 className="text-[2.5rem] leading-[1.2] font-bold text-[var(--primary)] tracking-tight">
          Siryan
        </h1>
      </Link>
      <p className="text-sm text-[var(--text-secondary)] mt-2">
        Clinical Serenity in Data Management
      </p>
    </div>
  );
}
