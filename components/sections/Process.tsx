"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Search, Map, Palette, Code2, TestTube, Rocket, HeartHandshake, Lightbulb } from "lucide-react";

const steps = [
  { num: "01", icon: Lightbulb, title: "Discovery", desc: "We dive deep into your business, goals, and audience to understand the full picture.", color: "text-amber-500 dark:text-amber-400", bg: "bg-amber-500/10" },
  { num: "02", icon: Search, title: "Research", desc: "Competitive analysis, user research, and technical feasibility assessment.", color: "text-blue-500 dark:text-blue-400", bg: "bg-blue-500/10" },
  { num: "03", icon: Map, title: "Planning", desc: "Architecture design, sprint planning, and a detailed project roadmap.", color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-500/10" },
  { num: "04", icon: Palette, title: "Design", desc: "Premium UI/UX design with interactive prototypes and design system.", color: "text-pink-500 dark:text-pink-400", bg: "bg-pink-500/10" },
  { num: "05", icon: Code2, title: "Development", desc: "Clean, scalable code written with modern best practices and full test coverage.", color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-500/10" },
  { num: "06", icon: TestTube, title: "Testing", desc: "Rigorous QA, performance testing, and security audits before launch.", color: "text-cyan-600 dark:text-cyan-400", bg: "bg-cyan-500/10" },
  { num: "07", icon: Rocket, title: "Launch", desc: "Smooth deployment with CI/CD pipelines and real-time monitoring.", color: "text-orange-500 dark:text-orange-400", bg: "bg-orange-500/10" },
  { num: "08", icon: HeartHandshake, title: "Support", desc: "Ongoing maintenance, updates, analytics, and dedicated post-launch care.", color: "text-rose-500 dark:text-rose-400", bg: "bg-rose-500/10" },
];

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="process" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gray-50 dark:bg-[rgba(21,19,26,0.65)] border-y border-black/[0.06] dark:border-[rgba(255,255,255,0.06)] transition-colors duration-300 backdrop-blur-sm" />
      <div className="absolute inset-0 bg-dot opacity-20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.04),transparent)]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="badge mb-5 mx-auto w-fit">Our Process</div>
          <h2 className="heading-xl text-gray-900 dark:text-white mb-5">
            How We Turn Ideas Into<br />
            <span className="text-gradient-blue">Reality</span>
          </h2>
          <p className="text-gray-500 dark:text-zinc-400 text-base leading-relaxed">
            A battle-tested 8-step process that ensures every project is delivered on time, on budget,
            and beyond expectations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {steps.map((step, i) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              className="card card-hover rounded-2xl p-6 group relative overflow-hidden"
            >
              <div className="absolute top-4 right-4 font-black text-gray-900/[0.04] dark:text-white/[0.04] select-none" style={{ fontSize: "3.5rem", lineHeight: 1 }}>
                {step.num}
              </div>
              <div className={`w-10 h-10 rounded-xl ${step.bg} flex items-center justify-center mb-4 relative z-10 group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className={`w-5 h-5 ${step.color}`} />
              </div>
              <div className="relative z-10">
                <div className={`text-[10px] font-bold ${step.color} mb-1.5 tracking-widest uppercase`}>{step.num}</div>
                <h3 className="text-gray-900 dark:text-white font-semibold text-[14px] mb-2">{step.title}</h3>
                <p className="text-gray-500 dark:text-zinc-500 text-[12px] leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="text-center mt-12"
        >
          <button
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#7C5CFF] to-[#5B3DF5] text-white text-sm font-semibold shadow-lg shadow-[rgba(124,92,255,0.22)] hover:shadow-[rgba(124,92,255,0.40)] hover:-translate-y-0.5 transition-all"
          >
            Begin Your Journey
          </button>
        </motion.div>
      </div>
    </section>
  );
}
