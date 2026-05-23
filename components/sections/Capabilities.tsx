"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Globe, Layers, Server, Monitor, Link2, ShoppingBag,
  Sparkles, Zap, Search, Smartphone, Shield, Palette,
} from "lucide-react";

const capabilities = [
  {
    icon: Globe,
    title: "Next.js Development",
    desc: "Server-side rendering, static generation, and edge functions for blazing-fast web apps.",
    accent: "from-blue-500/15 to-blue-600/5",
    iconColor: "text-blue-400",
    glow: "rgba(59,130,246,0.15)",
    border: "rgba(59,130,246,0.2)",
  },
  {
    icon: Layers,
    title: "React Frontend Engineering",
    desc: "Component-driven UIs with clean state management, hooks, and modern React patterns.",
    accent: "from-cyan-500/15 to-cyan-600/5",
    iconColor: "text-cyan-400",
    glow: "rgba(6,182,212,0.15)",
    border: "rgba(6,182,212,0.2)",
  },
  {
    icon: Server,
    title: "Node.js Backend Systems",
    desc: "Scalable REST and GraphQL APIs built with Node.js, Express, and microservice-ready architecture.",
    accent: "from-emerald-500/15 to-emerald-600/5",
    iconColor: "text-emerald-400",
    glow: "rgba(16,185,129,0.15)",
    border: "rgba(16,185,129,0.2)",
  },
  {
    icon: Palette,
    title: "Modern UI/UX Design",
    desc: "Pixel-perfect interfaces with premium aesthetics, smooth transitions, and intuitive flows.",
    accent: "from-pink-500/15 to-pink-600/5",
    iconColor: "text-pink-400",
    glow: "rgba(236,72,153,0.15)",
    border: "rgba(236,72,153,0.2)",
  },
  {
    icon: Link2,
    title: "API Integrations",
    desc: "Seamless connections to third-party services — payment gateways, CRMs, logistics, and more.",
    accent: "from-violet-500/15 to-violet-600/5",
    iconColor: "text-violet-400",
    glow: "rgba(139,92,246,0.15)",
    border: "rgba(139,92,246,0.2)",
  },
  {
    icon: ShoppingBag,
    title: "Ecommerce Solutions",
    desc: "Full-stack online stores with cart, checkout, payments, and inventory management built-in.",
    accent: "from-amber-500/15 to-amber-600/5",
    iconColor: "text-amber-400",
    glow: "rgba(245,158,11,0.15)",
    border: "rgba(245,158,11,0.2)",
  },
  {
    icon: Sparkles,
    title: "AI-Powered Interfaces",
    desc: "GPT-4, Claude, and Gemini integrations baked directly into your product experience.",
    accent: "from-purple-500/15 to-purple-600/5",
    iconColor: "text-purple-400",
    glow: "rgba(168,85,247,0.15)",
    border: "rgba(168,85,247,0.2)",
  },
  {
    icon: Zap,
    title: "Performance Optimisation",
    desc: "Sub-second load times with image optimisation, lazy loading, caching, and edge delivery.",
    accent: "from-yellow-500/15 to-yellow-600/5",
    iconColor: "text-yellow-400",
    glow: "rgba(234,179,8,0.15)",
    border: "rgba(234,179,8,0.2)",
  },
  {
    icon: Search,
    title: "SEO-Friendly Architecture",
    desc: "Semantic HTML, structured data, sitemap generation, and Core Web Vitals-ready code.",
    accent: "from-green-500/15 to-green-600/5",
    iconColor: "text-green-400",
    glow: "rgba(34,197,94,0.15)",
    border: "rgba(34,197,94,0.2)",
  },
  {
    icon: Smartphone,
    title: "Mobile-Responsive UI",
    desc: "Every pixel adapts fluidly — designed mobile-first and tested across all screen sizes.",
    accent: "from-sky-500/15 to-sky-600/5",
    iconColor: "text-sky-400",
    glow: "rgba(14,165,233,0.15)",
    border: "rgba(14,165,233,0.2)",
  },
  {
    icon: Shield,
    title: "Secure Auth Systems",
    desc: "JWT, OAuth 2.0, SSO, role-based access control, and industry-standard security practices.",
    accent: "from-indigo-500/15 to-indigo-600/5",
    iconColor: "text-indigo-400",
    glow: "rgba(99,102,241,0.15)",
    border: "rgba(99,102,241,0.2)",
  },
  {
    icon: Monitor,
    title: "Responsive Web Design",
    desc: "Beautiful layouts that look and feel premium across desktop, tablet, and mobile devices.",
    accent: "from-teal-500/15 to-teal-600/5",
    iconColor: "text-teal-400",
    glow: "rgba(20,184,166,0.15)",
    border: "rgba(20,184,166,0.2)",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055 } },
};
const item = {
  hidden: { opacity: 0, y: 22 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Capabilities() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gray-50 dark:bg-transparent" />
      <div className="absolute inset-0 bg-dot opacity-[0.12]" />
      {/* Subtle mid-glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none hidden dark:block"
        style={{ background: "radial-gradient(ellipse at center, rgba(124,92,255,0.06), transparent)" }} />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          {/* Label pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6
            bg-black/[0.04] dark:bg-white/[0.04]
            border border-black/[0.08] dark:border-[rgba(255,255,255,0.08)]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#8B5CF6]" />
            <span className="text-[11px] font-semibold uppercase tracking-widest text-gray-500 dark:text-[#8A8A95]">
              Built With Modern Technology
            </span>
          </div>

          <h2 className="heading-xl text-gray-900 dark:text-white mb-4">
            What We<br />
            <span className="text-gradient-purple">Deliver</span>
          </h2>
          <p className="text-gray-500 dark:text-[#8A8A95] text-base leading-relaxed">
            Every project is built on a solid technical foundation — using the right tools,
            the right patterns, and an eye for craft at every layer.
          </p>
        </motion.div>

        {/* Capabilities grid */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? "show" : "hidden"}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {capabilities.map((cap) => (
            <motion.div
              key={cap.title}
              variants={item}
              className="group relative rounded-[20px] p-5 cursor-default overflow-hidden transition-all duration-300"
              style={{
                background: "rgba(20,20,24,0.75)",
                border: `1px solid rgba(255,255,255,0.08)`,
                boxShadow: "0 10px 40px rgba(0,0,0,0.35)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
              }}
              whileHover={{
                y: -4,
                transition: { duration: 0.25 },
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = cap.border;
                (e.currentTarget as HTMLElement).style.boxShadow =
                  `0 16px 48px rgba(0,0,0,0.4), 0 0 28px ${cap.glow}`;
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.08)";
                (e.currentTarget as HTMLElement).style.boxShadow = "0 10px 40px rgba(0,0,0,0.35)";
              }}
            >
              {/* Gradient bleed from icon colour */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cap.accent} opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[20px]`} />

              <div className="relative z-10">
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    border: `1px solid ${cap.border}`,
                    boxShadow: `0 0 16px ${cap.glow}`,
                  }}
                >
                  <cap.icon className={`w-5 h-5 ${cap.iconColor}`} />
                </div>

                {/* Text */}
                <h3 className="text-white font-semibold text-[14px] mb-1.5 leading-snug">
                  {cap.title}
                </h3>
                <p className="text-[#8A8A95] text-[12px] leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Footer tag-line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.5 }}
          className="text-center mt-10 text-[#8A8A95] text-sm"
        >
          Full-stack delivery from design to deployment — no outsourcing, no shortcuts.
        </motion.p>
      </div>
    </section>
  );
}
