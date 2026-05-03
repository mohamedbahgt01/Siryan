import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Siryan Healthcare | The Future of Hospital Management",
  description: "Empowering hospitals and patients with a unified platform for bookings, consultations, and complete clinical oversight. Designed for clarity, built for care.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased scroll-smooth`}>
      <body className="min-h-full font-[var(--font-manrope)]">{children}</body>
    </html>
  );
}
