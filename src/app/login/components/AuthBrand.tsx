import Image from "next/image";
import Link from "next/link";

export function AuthBrand({
  size = "md",
  variant = "dark",
}: {
  size?: "sm" | "md" | "lg";
  variant?: "dark" | "light";
}) {
  const iconSizes = { sm: 28, md: 38, lg: 42 };
  const textClasses = {
    sm: "text-xl font-bold",
    md: "text-4xl font-bold",
    lg: "text-4xl font-bold",
  };

  return (
    <Link href="/" className="flex items-center gap-3">
      <Image
        src="/images/siryan-icon.svg"
        alt="Siryan"
        width={iconSizes[size]}
        height={iconSizes[size]}
        className="shrink-0"
      />
      <span
        className={`${textClasses[size]} ${
          variant === "light" ? "text-white" : "text-[var(--text-primary)]"
        } tracking-[0.02em]`}
      >
        SIRYAN
      </span>
    </Link>
  );
}
