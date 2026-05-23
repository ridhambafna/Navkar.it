"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Globe, Smartphone, ShoppingBag, Bot, Cpu, MessageSquare, Link2, Layout, FileText, Rocket, Cog, Database } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Globe,
    title: "Website Development",
    desc: "Lightning-fast, SEO-optimized websites and web apps built with modern frameworks.",
    color: "text-blue-500 dark:text-blue-400",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    href: "/services/website-development",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    desc: "Native and cross-platform mobile apps with stunning UI and smooth performance.",
    color: "text-violet-500 dark:text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    href: "/services/mobile-app-development",
  },
  {
    icon: ShoppingBag,
    title: "E-commerce Development",
    desc: "Complete online stores with payments, inventory, and conversion-optimized UX.",
    color: "text-emerald-600 dark:text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    href: "/services/ecommerce-development",
  },
  {
    icon: Bot,
    title: "AI Chatbots",
    desc: "Intelligent chatbots trained on your business data — answering, qualifying and converting 24/7.",
    color: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
    href: "/services/ai-chatbots",
  },
  {
    icon: Cpu,
    title: "AI Integrations",
    desc: "Embed GPT-4, Claude, Gemini and custom AI into your existing products and workflows.",
    color: "text-purple-600 dark:text-purple-400",
    bg: "bg-purple-500/10",
    border: "border-purple-500/20",
    href: "/services/ai-integrations",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp Automation",
    desc: "Turn WhatsApp into a growth engine — automated replies, broadcasts, and order updates.",
    color: "text-green-600 dark:text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
    href: "/services/whatsapp-automation",
  },
  {
    icon: Cog,
    title: "Business Automation",
    desc: "Eliminate manual work with trigger-based workflows that run your business on autopilot.",
    color: "text-orange-600 dark:text-orange-400",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    href: "/services/business-automation",
  },
  {
    icon: Database,
    title: "ERP / CRM Systems",
    desc: "Custom enterprise systems that centralize your operations and replace spreadsheet chaos.",
    color: "text-indigo-600 dark:text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    href: "/services/erp-crm-systems",
  },
  {
    icon: Link2,
    title: "API Integrations",
    desc: "Connect your tools with robust APIs — payments, logistics, CRM, and custom backends.",
    color: "text-cyan-600 dark:text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    href: "/services/api-integrations",
  },
  {
    icon: Layout,
    title: "Portfolio Websites",
    desc: "Bespoke portfolio sites that make a powerful first impression for creatives and professionals.",
    color: "text-pink-500 dark:text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
    href: "/services/portfolio-websites",
  },
  {
    icon: FileText,
    title: "Catalogue Websites",
    desc: "Professional product catalogues for B2B businesses with inquiry management built-in.",
    color: "text-teal-600 dark:text-teal-400",
    bg: "bg-teal-500/10",
    border: "border-teal-500/20",
    href: "/services/catalogue-websites",
  },
  {
    icon: Rocket,
    title: "Startup MVP",
    desc: "From idea to market in weeks — lean, scalable MVPs built to validate and attract investors.",
    color: "text-rose-500 dark:text-rose-400",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    href: "/services/startup-mvp",
  },

];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="services" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-[0.15]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <div className="badge badge-purple mb-5 mx-auto w-fit">Our Services</div>
          <h2 className="heading-xl text-gray-900 dark:text-white mb-5">
            Everything You Need to<br />
            <span className="text-gradient-purple">Build & Scale</span>
          </h2>
          <p className="text-gray-500 dark:text-zinc-400 text-base leading-relaxed">
            From concept to launch and beyond — full-spectrum digital services that help modern
            businesses thrive in a competitive landscape.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {services.map((svc) => (
            <motion.div key={svc.title} variants={cardVariants}>
              <Link href={svc.href} className="group block h-full">
                <div className={`card card-hover h-full p-5 flex flex-col gap-3 border ${svc.border} rounded-2xl relative overflow-hidden transition-all duration-300`}>
                  {/* Subtle glow on hover */}
                  <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl ${svc.bg}`}
                    style={{ mixBlendMode: "overlay" }} />

                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-xl ${svc.bg} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <svc.icon className={`w-5 h-5 ${svc.color}`} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <h3 className="text-gray-900 dark:text-white font-semibold text-[14px] mb-1.5 leading-tight">{svc.title}</h3>
                    <p className="text-gray-500 dark:text-zinc-500 text-[12px] leading-relaxed">{svc.desc}</p>
                  </div>

                  {/* CTA */}
                  <div className={`flex items-center gap-1 text-[11px] font-medium ${svc.color} opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-200`}>
                    Learn more <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 dark:text-zinc-500 text-sm mb-4">Not sure what you need?</p>
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-black/[0.1] dark:border-white/[0.1] text-gray-600 dark:text-zinc-300 hover:text-gray-900 dark:hover:text-white hover:border-purple-500/40 dark:hover:border-purple-500/40 text-sm font-medium transition-all hover:-translate-y-0.5"
          >
            Let&apos;s Talk
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
