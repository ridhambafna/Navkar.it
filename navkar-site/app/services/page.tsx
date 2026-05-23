import Link from "next/link";
import { services } from "@/lib/services";
import {
  Globe, ShoppingCart, Bot, Smartphone, Cog, Database,
  Cpu, MessageSquare, Link2, Layout, FileText, Rocket, ArrowRight
} from "lucide-react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServicePageExtras from "@/components/ui/ServicePageExtras";

export const metadata: Metadata = {
  title: "Services — Navkar.it",
  description: "Explore all digital technology services offered by Navkar.it.",
};

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe, ShoppingCart, Bot, Smartphone, Cog, Database,
  Cpu, MessageSquare, Link2, Layout, FileText, Rocket,
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0B0F] text-gray-900 dark:text-white transition-colors duration-300">
      <ServicePageExtras />

      {/* Dark bg gradient */}
      <div className="fixed inset-0 pointer-events-none hidden dark:block" style={{ zIndex: 0 }}>
        <div className="absolute inset-0" style={{
          background: "radial-gradient(circle at top left, rgba(124,92,255,0.16), transparent 35%), radial-gradient(circle at bottom right, rgba(124,92,255,0.12), transparent 30%), linear-gradient(180deg, #0B0B0F 0%, #15131A 100%)"
        }} />
        <div className="absolute inset-0" style={{
          background: "radial-gradient(ellipse 120% 100% at 50% 50%, transparent 40%, rgba(10,8,20,0.7) 100%)"
        }} />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-28 pb-24">
          {/* Header */}
          <div className="max-w-2xl mb-16">
            <Link href="/"
              className="inline-flex items-center gap-2 text-[13px] text-gray-500 dark:text-[#8A8A95] hover:text-gray-900 dark:hover:text-white mb-8 transition-colors">
              ← Back to Home
            </Link>
            <div className="badge mb-5">All Services</div>
            <h1 className="text-[3rem] sm:text-[4rem] font-black tracking-tight text-gray-900 dark:text-white leading-[1.05] mb-4">
              Everything under<br />
              <span className="text-gradient-purple">technology.</span>
            </h1>
            <p className="text-gray-500 dark:text-[#8A8A95] text-[16px] leading-relaxed">
              Focused services. From your first website to enterprise-grade AI integrations.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {services.map((svc) => {
              const Icon = iconMap[svc.icon] ?? Globe;
              return (
                <Link
                  key={svc.slug}
                  href={`/services/${svc.slug}`}
                  className="group flex flex-col gap-4 p-6 rounded-2xl border transition-all duration-200 hover:-translate-y-0.5 card card-hover"
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                    style={{ background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.2)" }}>
                    <Icon className="w-5 h-5 text-[#8B5CF6]" />
                  </div>
                  <div className="flex-1">
                    <h2 className="text-[15px] font-semibold text-gray-900 dark:text-white mb-2">{svc.title}</h2>
                    <p className="text-[13px] text-gray-500 dark:text-[#8A8A95] leading-relaxed">{svc.tagline}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-[12.5px] text-[#8B5CF6] font-medium">
                    Explore service
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 text-center">
            <p className="text-gray-500 dark:text-[#8A8A95] text-[14px] mb-4">Don&apos;t see exactly what you need?</p>
            <Link href="/#contact" className="btn-primary text-[13.5px]">
              Talk to Us
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
