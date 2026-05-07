interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  inverted?: boolean;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  inverted = false,
}: SectionHeaderProps) {
  return (
    <div
      className={`mb-14 max-w-3xl ${
        align === "center" ? "mx-auto text-center" : "text-left"
      }`}
    >
      {eyebrow ? (
        <p
          className={`mb-3 text-xs font-bold uppercase tracking-[0.22em] ${
            inverted ? "text-cyan-200" : "text-[#D4145A]"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl ${
          inverted ? "text-white" : "text-[#17283A] dark:text-white"
        }`}
      >
        {title}
      </h2>
      {subtitle ? (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            inverted ? "text-slate-300" : "text-[#64748B] dark:text-slate-300"
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
