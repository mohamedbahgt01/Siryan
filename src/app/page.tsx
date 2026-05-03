import { Navbar, HeroSection, FeaturesSection, Footer } from "@/components/landing";

export default function LandingPage() {
  return (
    <div className="bg-gradient-to-br from-[#f0f8f8] via-[#e6f2f2] to-white min-h-screen flex flex-col selection:bg-brand-primary-light selection:text-white">
      <Navbar />
      <main className="flex-grow pt-[88px]">
        <HeroSection />
        <FeaturesSection />
      </main>
      <Footer />
    </div>
  );
}
