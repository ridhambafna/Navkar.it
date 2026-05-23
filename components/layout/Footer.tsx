"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Mail, Phone, MapPin, Link2 } from "lucide-react";
import NavkarLogo from "@/components/ui/NavkarLogo";

/* Instagram SVG — lucide-react doesn't include brand icons */
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <circle cx="12" cy="12" r="4.5"/>
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
    </svg>
  );
}

const services = [
  { label: "Website Development", href: "/services/website-development" },
  { label: "Mobile App Development", href: "/services/mobile-app-development" },
  { label: "E-commerce Development", href: "/services/ecommerce-development" },
  { label: "AI Chatbots", href: "/services/ai-chatbots" },
  { label: "AI Integrations", href: "/services/ai-integrations" },
  { label: "WhatsApp Automation", href: "/services/whatsapp-automation" },
];

const moreServices = [
  { label: "Business Automation", href: "/services/business-automation" },
  { label: "ERP / CRM Systems", href: "/services/erp-crm-systems" },
  { label: "API Integrations", href: "/services/api-integrations" },
  { label: "Portfolio Websites", href: "/services/portfolio-websites" },
  { label: "Startup MVP", href: "/services/startup-mvp" },
];

const company = [
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  const [copied, setCopied] = useState(false);

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <footer className="relative bg-white dark:bg-transparent border-t border-black/[0.07] dark:border-purple-500/10 overflow-hidden transition-colors duration-300">
      {/* Top edge glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      {/* CTA Banner */}
      <div className="relative border-b border-black/[0.07] dark:border-white/[0.05] py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gray-50 dark:bg-transparent transition-colors duration-300" />
        <div className="absolute inset-0 bg-grid opacity-25" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(111,61,255,0.08),transparent)] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <div className="max-w-2xl">
            <div className="badge badge-purple mb-6 w-fit">Ready to Start?</div>
            <h2 className="heading-xl text-gray-900 dark:text-white mb-5">
              Let&apos;s Build Something<br />
              <span className="text-gradient-purple">Extraordinary</span>
            </h2>
            <p className="text-gray-500 dark:text-zinc-400 text-base mb-8 leading-relaxed max-w-lg">
              Partner with Navkar.it to transform your vision into a world-class digital product.
              From idea to launch — we&apos;ve got you covered.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/#contact" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C5CFF] to-[#5B3DF5] text-white font-semibold text-sm shadow-lg shadow-[rgba(124,92,255,0.22)] hover:shadow-[rgba(124,92,255,0.40)] hover:-translate-y-0.5 transition-all group">
                Start Your Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </Link>
              <a href="https://wa.me/919766044980" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-black/[0.1] dark:border-white/[0.1] text-gray-600 dark:text-zinc-300 hover:text-gray-900 dark:hover:text-white hover:border-black/[0.2] dark:hover:border-white/[0.2] font-medium text-sm transition-all hover:-translate-y-0.5">
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-5 w-fit">
              <NavkarLogo height={44} />
              <span className="text-[13px] font-semibold tracking-[0.2em] uppercase leading-none text-gray-900 dark:text-[#F5F5F7]">
                NAVKAR<span className="text-[#7C5CFF] dark:text-[#B8A8FF]">.IT</span>
              </span>
            </Link>
            <p className="text-gray-500 dark:text-zinc-500 text-sm leading-relaxed mb-6">
              Premium IT agency building futuristic websites, apps, and AI solutions worldwide.
            </p>
            <div className="space-y-3 mb-7">
              <a href="mailto:theridhbafna@gmail.com" className="flex items-center gap-2.5 text-gray-500 dark:text-zinc-500 hover:text-gray-800 dark:hover:text-zinc-300 transition-colors text-sm group">
                <div className="w-7 h-7 rounded-lg bg-black/[0.05] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.07] flex items-center justify-center group-hover:border-purple-500/30 transition-colors flex-shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span className="truncate">theridhbafna@gmail.com</span>
              </a>
              <a href="tel:+919766044980" className="flex items-center gap-2.5 text-gray-500 dark:text-zinc-500 hover:text-gray-800 dark:hover:text-zinc-300 transition-colors text-sm group">
                <div className="w-7 h-7 rounded-lg bg-black/[0.05] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.07] flex items-center justify-center group-hover:border-purple-500/30 transition-colors flex-shrink-0">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                +91 97660 44980
              </a>
              <div className="flex items-center gap-2.5 text-gray-400 dark:text-zinc-600 text-sm">
                <div className="w-7 h-7 rounded-lg bg-black/[0.05] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.07] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </div>
                Bhiwandi, Maharashtra, India
              </div>
            </div>
            <div className="flex items-center gap-2">
              {/* Instagram */}
              <a
                href="https://www.instagram.com/navkar.it/"
                target="_blank" rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.07] flex items-center justify-center text-gray-400 dark:text-zinc-500 hover:text-pink-500 dark:hover:text-pink-400 hover:bg-pink-500/10 hover:border-pink-500/30 transition-all"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              {/* Copy page link */}
              <button
                onClick={copyLink}
                aria-label="Copy page link"
                title={copied ? "Copied!" : "Copy link"}
                className="w-9 h-9 rounded-xl bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.07] flex items-center justify-center text-gray-400 dark:text-zinc-500 hover:text-[#8B5CF6] hover:bg-purple-500/10 hover:border-purple-500/30 transition-all relative"
              >
                <Link2 className="w-4 h-4" />
                {copied && (
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 rounded-lg bg-[#8B5CF6] text-white text-[10px] font-medium whitespace-nowrap">
                    Copied!
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-sm mb-5">Services</h4>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-500 dark:text-zinc-500 hover:text-gray-800 dark:hover:text-zinc-300 text-sm transition-colors hover:translate-x-0.5 inline-block">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Services */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-sm mb-5">More Services</h4>
            <ul className="space-y-3">
              {moreServices.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-500 dark:text-zinc-500 hover:text-gray-800 dark:hover:text-zinc-300 text-sm transition-colors hover:translate-x-0.5 inline-block">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-sm mb-5">Company</h4>
            <ul className="space-y-3">
              {company.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-gray-500 dark:text-zinc-500 hover:text-gray-800 dark:hover:text-zinc-300 text-sm transition-colors hover:translate-x-0.5 inline-block">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-gray-900 dark:text-white font-semibold text-sm mb-5">Stay Updated</h4>
            <p className="text-gray-500 dark:text-zinc-500 text-sm mb-4 leading-relaxed">Get the latest in tech, AI, and digital innovation.</p>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-2.5">
              <input type="email" placeholder="your@email.com"
                className="w-full px-3.5 py-2.5 bg-black/[0.03] dark:bg-white/[0.04] border border-black/[0.08] dark:border-white/[0.08] rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-zinc-600 focus:outline-none focus:border-purple-500/40 focus:bg-black/[0.04] dark:focus:bg-white/[0.06] transition-all" />
              <button type="submit" className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#7C5CFF]/80 to-[#5B3DF5]/80 text-white text-sm font-medium hover:from-[#8B5CF6] hover:to-indigo-600 transition-all">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-black/[0.06] dark:border-white/[0.05] py-5">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-400 dark:text-zinc-600 text-xs">© {year} Navkar.it — All rights reserved. Built with ❤️ in India.</p>
          <div className="flex items-center gap-5">
            {[{ label: "Privacy Policy", href: "/privacy" }, { label: "Terms of Service", href: "/terms" }].map((item) => (
              <Link key={item.label} href={item.href} className="text-gray-400 dark:text-zinc-600 hover:text-gray-600 dark:hover:text-zinc-400 text-xs transition-colors">
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
