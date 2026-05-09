"use client";

import { LoginVisualPanel } from "./LoginVisualPanel";
import { LoginForm } from "./LoginForm";

export function LoginPage() {
  return (
    <main className="min-h-screen overflow-y-auto bg-[var(--surface)] text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-white lg:grid lg:h-screen lg:grid-cols-2 lg:overflow-hidden">
      <LoginVisualPanel />

      <section className="relative flex min-h-[58vh] items-center justify-center overflow-hidden bg-[var(--surface)] px-6 py-10 sm:px-10 lg:min-h-screen lg:px-16">
        <div className="absolute left-1/2 top-0 h-[420px] w-[680px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(212,20,90,0.12),rgba(0,166,166,0.08)_42%,transparent_70%)] blur-3xl" />
        <div className="relative z-10 w-full max-w-[384px]">
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
