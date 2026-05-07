import Image from "next/image";
import { AuthBrand } from "./AuthBrand";

export function LoginVisualPanel() {
  return (
    <section className="relative flex min-h-[42vh] flex-col items-center overflow-hidden bg-[#17283A] px-6 py-8 text-white sm:min-h-[48vh] lg:min-h-screen lg:px-12 lg:py-16">
      <Image
        src="/images/siryan_secure_login1.png"
        alt="Secure Siryan healthcare illustration"
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        priority
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,40,58,0.66),rgba(23,40,58,0.16)_45%,rgba(23,40,58,0.6)),radial-gradient(circle_at_22%_18%,rgba(212,20,90,0.24),transparent_34%),radial-gradient(circle_at_82%_78%,rgba(0,166,166,0.26),transparent_34%)]" />

      <div className="relative z-10 mt-2 lg:mt-7">
        <AuthBrand size="md" variant="light" />
      </div>

      <div className="relative z-10 flex-1" />

      <div className="relative z-10 pb-3 text-center text-2xl font-bold leading-tight text-white drop-shadow-[0_8px_24px_rgba(23,40,58,0.42)] sm:text-[1.7rem] lg:pb-20">
        Premium Smart Healthcare OS.
      </div>
    </section>
  );
}
