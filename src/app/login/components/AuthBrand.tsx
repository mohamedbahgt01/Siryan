import Image from "next/image";
import Link from "next/link";

/**
 * Reusable brand mark for auth pages — icon + "Siryan" text.
 * Supports different sizes via the `size` prop.
 */
export function AuthBrand({
  size = "md",
}: {
  size?: "sm" | "md" | "lg";
}) {
  const iconSizes = { sm: 24, md: 32, lg: 36 };
  const textClasses = {
    sm: "text-lg font-semibold",
    md: "text-2xl font-semibold",
    lg: "text-2xl font-bold",
  };

  return (
    <Link href="/" className="flex items-center gap-2.5">
      <Image
        src="/images/siryan-icon.svg"
        alt="Siryan"
        width={iconSizes[size]}
        height={iconSizes[size]}
        className="shrink-0"
      />
      <span className={`${textClasses[size]} text-brand-text tracking-tight`}>
        Siryan
      </span>
    </Link>
  );
}
