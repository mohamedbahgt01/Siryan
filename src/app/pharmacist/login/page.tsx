"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { HiOutlineEye, HiOutlineEyeSlash, HiOutlineLockClosed } from "react-icons/hi2";


export default function PharmacistLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string; general?: string }>({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e: typeof errors = {};
    if (!email) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Invalid email format";
    if (!password) e.password = "Password is required";
    return e;
  }

  async function handleSubmit(ev: FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setLoading(true);

    // Simulate network delay
    await new Promise((r) => setTimeout(r, 800));

    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("siryan_pharmacist_session", JSON.stringify({ role: "pharmacist", email }));
      }
      router.push("/pharmacist/dashboard");
    } else {
      setErrors({ general: "Invalid email or password. Please try again." });
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen overflow-y-auto bg-[var(--surface)] text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-white lg:grid lg:h-screen lg:grid-cols-2 lg:overflow-hidden">
      {/* Left visual panel */}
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
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-white/20">
              <Image src="/images/siryan-icon.svg" alt="Siryan" width={28} height={28} priority />
            </span>
            <span className="text-2xl font-black tracking-tight text-white">
              Siryan
              <span className="block text-[10px] font-black uppercase tracking-[0.22em] text-[#D4145A]/80">
                Healthcare
              </span>
            </span>
          </Link>
        </div>

        <div className="relative z-10 flex-1" />

        <div className="relative z-10 pb-3 text-center text-2xl font-bold leading-tight text-white drop-shadow-[0_8px_24px_rgba(23,40,58,0.42)] sm:text-[1.7rem] lg:pb-20">
          Premium Smart Healthcare OS.
        </div>
      </section>

      {/* Right form panel */}
      <section className="relative flex min-h-[58vh] items-center justify-center overflow-hidden bg-[var(--surface)] px-6 py-10 sm:px-10 lg:min-h-screen lg:px-16">
        <div className="absolute left-1/2 top-0 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,20,90,0.12),rgba(0,166,166,0.08)_42%,transparent_70%)] blur-3xl" />
        <div className="relative z-10 w-full max-w-[384px]">
          <div className="mb-10 text-center">
            <h1 className="mb-2 text-4xl font-black leading-tight text-[var(--text-primary)] sm:text-[2.65rem]">
              Patient Portal
            </h1>
            <p className="text-lg font-medium text-[#64748B]">
              Pharmacist Access
            </p>
          </div>

          {errors.general && (
            <div className="mb-6 rounded-lg bg-brand-error-container px-4 py-3 text-sm font-medium text-brand-error" role="alert">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4.5" noValidate>
            {/* Email */}
            <div>
              <label htmlFor="pharm-email" className="sr-only">Email</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5 text-[var(--text-secondary)]">
                  <HiOutlineEnvelope className="h-5 w-5" />
                </div>
                <input
                  id="pharm-email"
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrors((p) => ({ ...p, email: undefined, general: undefined })); }}
                  placeholder="pharmacist@gmail.com"
                  autoComplete="email"
                  className={`block h-[54px] w-full rounded-2xl border bg-white/80 pl-14 pr-4 text-base text-[#17283A] shadow-sm placeholder:text-[#64748B] transition-colors focus:border-[#D4145A] focus:outline-none focus:ring-4 focus:ring-[#D4145A]/10 ${errors.email ? "border-brand-error" : "border-[#E8E2D8]"}`}
                />
              </div>
              {errors.email && <p className="mt-1.5 text-xs font-medium text-brand-error">{errors.email}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="pharm-password" className="sr-only">Password</label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-5 text-[var(--text-secondary)]">
                  <HiOutlineLockClosed className="h-5 w-5" />
                </div>
                <input
                  id="pharm-password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrors((p) => ({ ...p, password: undefined, general: undefined })); }}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className={`block h-[54px] w-full rounded-2xl border bg-[var(--surface-overlay)] pl-14 pr-14 text-base text-[var(--text-primary)] shadow-sm placeholder:text-[var(--text-secondary)] transition-colors focus:border-[var(--accent)] focus:outline-none focus:ring-4 focus:ring-[var(--accent)]/10 ${errors.password ? "border-brand-error" : "border-[var(--border)]"}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute inset-y-0 right-0 flex cursor-pointer items-center pr-5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <HiOutlineEyeSlash className="h-5 w-5" /> : <HiOutlineEye className="h-5 w-5" />}
                </button>
              </div>
              {errors.password && <p className="mt-1.5 text-xs font-medium text-brand-error">{errors.password}</p>}
            </div>

            {/* Remember + Forgot */}
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="pharm-remember"
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="h-4 w-4 cursor-pointer rounded border-[var(--border)] bg-[var(--surface)] text-[var(--primary)] focus:ring-[var(--primary)]"
                />
                <label htmlFor="pharm-remember" className="ml-2 block cursor-pointer text-sm text-[var(--text-secondary)]">
                  Remember me
                </label>
              </div>
              <Link href="/forgot-password" className="text-sm font-bold text-[var(--accent)] transition-colors hover:text-[var(--accent-hover)]">
                Forgot Password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="flex h-14 w-full cursor-pointer items-center justify-center rounded-2xl bg-[#D4145A] px-4 text-base font-extrabold text-white shadow-[0_20px_45px_rgba(212,20,90,0.24)] transition-colors hover:bg-[#A9154D] focus:outline-none focus:ring-2 focus:ring-[#D4145A] focus:ring-offset-2 focus:ring-offset-[#FFFDF7] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="h-4 w-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Credentials hint */}
          <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--surface-raised)] p-4">
            <p className="mb-2 text-xs font-black uppercase tracking-wider text-[var(--text-secondary)]">Demo Credentials</p>
            <div className="space-y-1 text-sm text-[var(--text-secondary)]">
              <p><span className="font-bold text-[var(--text-primary)]">Email:</span> pharmacist@gmail.com</p>
              <p><span className="font-bold text-[var(--text-primary)]">Password:</span> tarekk1</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
