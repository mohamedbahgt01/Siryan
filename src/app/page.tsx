import {
  Navbar,
  HeroSection,
  FeaturesSection,
  HowItWorksSection,
  DepartmentsSection,
  TestimonialsSection,
  FAQSection,
  Footer,
  LandingScrollHandler,
  ScrollToTopButton,
} from "@/components/landing";

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[var(--surface)] text-[var(--text-primary)] selection:bg-[var(--accent)] selection:text-white dark:bg-[var(--background)] ">
      <LandingScrollHandler />
      <Navbar />
      <main className="pt-[88px]">
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <DepartmentsSection />
        <TestimonialsSection />
        <FAQSection />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}
