import type { Metadata } from "next";
import Image from "next/image";
import { AuthShowcase, RegisterForm } from "@/components/auth";

export const metadata: Metadata = {
  title: "Register - Siryan Healthcare",
  description:
    "Create your Siryan Healthcare account to access a secure, intuitive platform for managing medical workflows and patient care.",
};

export default function RegisterPage() {
  return (
    <div className="h-screen w-screen overflow-hidden flex bg-brand-surface text-brand-text">
      {/* Left: Visual Showcase (lg+) */}
      <AuthShowcase />

      {/* Right: Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-12 overflow-y-auto bg-brand-surface relative">
        {/* Mobile Brand Header */}
        <div className="absolute top-6 left-6 lg:hidden flex items-center gap-2 z-20">
          <Image
            src="/images/siryan-icon.svg"
            alt="Siryan"
            width={28}
            height={28}
          />
          <span className="text-xl font-semibold text-brand-text">Siryan</span>
        </div>

        <RegisterForm />

        {/* Decorative blurs */}
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl -z-10 translate-x-1/2 translate-y-1/2 pointer-events-none" />
        <div className="absolute top-0 left-0 w-64 h-64 bg-brand-brown/5 rounded-full blur-3xl -z-10 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      </div>
    </div>
  );
}
