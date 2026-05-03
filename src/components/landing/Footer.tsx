import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="w-full py-16 px-6 bg-white/80 backdrop-blur-md border-t border-slate-200/50">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 max-w-7xl mx-auto text-sm">
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-2">
          <div className="text-2xl font-bold text-brand-primary mb-4 flex items-center gap-2.5">
            <Image
              src="/images/siryan-icon.svg"
              alt="Siryan"
              width={28}
              height={28}
              className="shrink-0"
            />
            Siryan
          </div>
          <p className="text-brand-muted max-w-sm mb-6 leading-relaxed">
            © {new Date().getFullYear()} Siryan Healthcare. Clinical Serenity in
            Data Management.
          </p>
        </div>

        {/* Legal */}
        <div>
          <h4 className="font-semibold text-base text-brand-text mb-6">
            Legal
          </h4>
          <ul className="space-y-4">
            {["Privacy Policy", "Terms of Service", "HIPAA Compliance"].map(
              (item) => (
                <li key={item}>
                  <Link
                    href="#"
                    className="text-brand-muted hover:text-brand-primary transition-colors duration-200 font-medium"
                  >
                    {item}
                  </Link>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-semibold text-base text-brand-text mb-6">
            Support
          </h4>
          <ul className="space-y-4">
            {["Contact Support", "Security"].map((item) => (
              <li key={item}>
                <Link
                  href="#"
                  className="text-brand-muted hover:text-brand-primary transition-colors duration-200 font-medium"
                >
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
