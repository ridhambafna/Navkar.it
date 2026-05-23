"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Zap, Shield, Target, Users, Sparkles, TrendingUp } from "lucide-react";

const pillars = [
  { icon: Zap, title: "Speed & Performance", desc: "We build with Next.js, edge functions, and optimized architectures that load in milliseconds.", color: "text-amber-500 dark:text-amber-400", bg: "bg-amber-500/10" },
  { icon: Shield, title: "Enterprise Security", desc: "Security-first development with OWASP compliance, encrypted data, and secure infrastructure.", color: "text-blue-500 dark:text-blue-400", bg: "bg-blue-500/10" },
  { icon: Target, title: "Business-First Mindset", desc: "We don't just code — we understand your goals and build products that drive measurable results.", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10" },
  { icon: TrendingUp, title: "Built for Scale", desc: "Architecture designed to grow from MVP to enterprise without costly rewrites.", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-500/10" },
  { icon: Users, title: "Dedicated Partnership", desc: "Your success is our metric. We stay invested in your growth long after launch.", color: "text-pink-500 dark:text-pink-400", bg: "bg-pink-500/10" },
  { icon: Sparkles, title: "Cutting-Edge Technology", desc: "React, Next.js, AI, cloud — we use the latest stack to keep you ahead of competitors.", color: "text-cyan-600 dark:text-cyan-400", bg: "bg-cyan-500/10" },
];

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="about" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-white dark:bg-transparent transition-colors duration-300" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[radial-gradient(ellipse_at_top_right,rgba(124,92,255,0.06),transparent_60%)]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_bottom_left,rgba(139,92,246,0.05),transparent_60%)]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">

          {/* Left — Story */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <div className="badge badge-purple mb-6 w-fit">About Navkar.it</div>
              <h2 className="heading-xl text-gray-900 dark:text-white mb-6">
                Built by Builders,<br />
                <span className="text-gradient-purple">For Builders</span>
              </h2>
              <div className="space-y-4 text-gray-500 dark:text-zinc-400 text-base leading-relaxed">
                <p>
                  Navkar.it was born from a simple belief: <span className="text-gray-900 dark:text-white font-medium">technology should be a superpower for every business</span>, not just the ones with massive budgets.
                </p>
                <p>
                  We&apos;re a team of engineers, designers, and AI specialists who obsess over craft. We&apos;ve built products for startups, enterprises, and everything in between — each one designed to create real impact.
                </p>
                <p>
                  From a landing page to a full SaaS platform — when you work with Navkar.it, you get a partner who cares as much about your success as you do.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="mt-8"
            >
              <button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[#7C5CFF] to-[#5B3DF5] text-white text-sm font-semibold shadow-lg shadow-[rgba(124,92,255,0.22)] hover:shadow-[rgba(124,92,255,0.40)] hover:-translate-y-0.5 transition-all group"
              >
                Work With Us
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </button>
            </motion.div>

            <motion.blockquote
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="mt-10 pl-4 border-l-2 border-violet-500/40"
            >
              <p className="text-gray-400 dark:text-zinc-400 italic text-sm leading-relaxed">
                &ldquo;Great technology should feel invisible — it just works, elegantly. That&apos;s the standard we hold every project to.&rdquo;
              </p>
              <div className="mt-2 text-gray-300 dark:text-zinc-600 text-xs">— Navkar.it Team</div>
            </motion.blockquote>
          </div>

          {/* Right — Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
                className="card card-hover p-5 group"
              >
                <div className={`w-9 h-9 rounded-xl ${pillar.bg} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300`}>
                  <pillar.icon className={`w-4.5 h-4.5 ${pillar.color}`} />
                </div>
                <h3 className="text-gray-900 dark:text-white font-semibold text-[13px] mb-1.5">{pillar.title}</h3>
                <p className="text-gray-500 dark:text-zinc-500 text-[12px] leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
