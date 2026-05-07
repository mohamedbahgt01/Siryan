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
    <div className="min-h-screen overflow-x-hidden bg-[#FFFDF7] text-[#17283A] selection:bg-[#D4145A] selection:text-white dark:bg-[#0B1220] dark:text-white">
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
