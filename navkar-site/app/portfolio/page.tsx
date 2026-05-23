import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Portfolio from "@/components/sections/Portfolio";

export const metadata: Metadata = {
  title: "Portfolio — Navkar.it Projects & Case Studies",
  description: "Explore Navkar.it's portfolio of premium web apps, mobile apps, SaaS platforms, and AI solutions built for modern businesses.",
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        <div className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,0.06),transparent_60%)]" />
          <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 text-center mb-4">
            <div className="badge badge-purple mx-auto w-fit mb-4">Our Work</div>
            <h1 className="heading-display text-white mb-4">Portfolio</h1>
            <p className="text-zinc-400 text-base max-w-xl mx-auto">
              Projects built with passion, precision, and premium craftsmanship.
            </p>
          </div>
        </div>
        <Portfolio />
      </main>
      <Footer />
    </>
  );
}
