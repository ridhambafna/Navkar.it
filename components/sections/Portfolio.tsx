"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ExternalLink, ArrowRight } from "lucide-react";

const categories = ["All", "Web App", "Mobile", "AI", "E-commerce", "SaaS"];

const projects = [
  {
    title: "FinVault Dashboard",
    category: "Web App",
    desc: "Real-time financial analytics platform with AI-powered insights and portfolio tracking.",
    tags: ["Next.js", "TypeScript", "D3.js", "PostgreSQL"],
    gradient: "from-blue-600/20 via-indigo-600/20 to-violet-600/10",
    accentColor: "blue",
    status: "Live",
  },
  {
    title: "LuxStore Premium",
    category: "E-commerce",
    desc: "High-end fashion e-commerce with AR try-on, personalized recommendations, and Stripe payments.",
    tags: ["Next.js", "Shopify", "Stripe", "Three.js"],
    gradient: "from-pink-600/20 via-rose-600/20 to-orange-600/10",
    accentColor: "pink",
    status: "Live",
  },
  {
    title: "MediConnect Pro",
    category: "Web App",
    desc: "Healthcare management SaaS with patient records, telehealth, and smart scheduling.",
    tags: ["React", "Node.js", "MongoDB", "WebRTC"],
    gradient: "from-emerald-600/20 via-teal-600/20 to-cyan-600/10",
    accentColor: "emerald",
    status: "Live",
  },
  {
    title: "RideNow App",
    category: "Mobile",
    desc: "Ride-hailing mobile app with real-time GPS tracking, dynamic pricing, and driver analytics.",
    tags: ["React Native", "Firebase", "Maps API", "Redux"],
    gradient: "from-amber-600/20 via-orange-600/20 to-red-600/10",
    accentColor: "amber",
    status: "Live",
  },
  {
    title: "ChatFlow AI",
    category: "AI",
    desc: "Enterprise AI chatbot platform with RAG, multi-language support, and CRM integration.",
    tags: ["Python", "OpenAI", "LangChain", "FastAPI"],
    gradient: "from-violet-600/20 via-purple-600/20 to-fuchsia-600/10",
    accentColor: "violet",
    status: "Live",
  },
  {
    title: "Nexus SaaS",
    category: "SaaS",
    desc: "B2B project management SaaS with AI task automation, team collaboration, and smart reports.",
    tags: ["Next.js", "Prisma", "AWS", "OpenAI"],
    gradient: "from-cyan-600/20 via-sky-600/20 to-blue-600/10",
    accentColor: "cyan",
    status: "Beta",
  },
  {
    title: "GrowthHive CRM",
    category: "Web App",
    desc: "Intelligent CRM with AI lead scoring, pipeline automation, and revenue forecasting.",
    tags: ["Vue.js", "Django", "PostgreSQL", "ML"],
    gradient: "from-lime-600/20 via-green-600/20 to-emerald-600/10",
    accentColor: "lime",
    status: "Live",
  },
  {
    title: "StyleBot AI",
    category: "AI",
    desc: "Fashion AI assistant that provides personalized outfit recommendations based on body type.",
    tags: ["Python", "Claude API", "React", "Computer Vision"],
    gradient: "from-rose-600/20 via-pink-600/20 to-purple-600/10",
    accentColor: "rose",
    status: "Live",
  },
  {
    title: "TradeVault",
    category: "SaaS",
    desc: "Algorithmic trading platform with backtesting, live trading bots, and risk management tools.",
    tags: ["Next.js", "Python", "WebSockets", "Redis"],
    gradient: "from-indigo-600/20 via-blue-600/20 to-cyan-600/10",
    accentColor: "indigo",
    status: "Private Beta",
  },
];

const accentMap: Record<string, string> = {
  blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  pink: "text-pink-400 bg-pink-500/10 border-pink-500/20",
  emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  amber: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  violet: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  cyan: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
  lime: "text-lime-400 bg-lime-500/10 border-lime-500/20",
  rose: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  indigo: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
};

export default function Portfolio() {
  const [active, setActive] = useState("All");
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const filtered = active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section ref={ref} id="portfolio" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-dot opacity-20" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.04),transparent)]" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <div className="badge badge-purple mb-5 mx-auto w-fit">Our Work</div>
          <h2 className="heading-xl text-gray-900 dark:text-white mb-5">
            Products We&apos;re Proud Of
          </h2>
          <p className="text-gray-500 dark:text-zinc-400 text-base leading-relaxed">
            A curated selection of projects that pushed boundaries and delivered results.
          </p>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                active === cat
                  ? "bg-gray-900 dark:bg-white text-white dark:text-black"
                  : "text-gray-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white border border-black/[0.08] dark:border-white/[0.08] hover:border-black/[0.18] dark:hover:border-white/[0.18] bg-black/[0.03] dark:bg-white/[0.03]"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const accent = accentMap[project.accentColor] || "text-blue-400 bg-blue-500/10 border-blue-500/20";
              return (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="group card card-hover rounded-2xl overflow-hidden cursor-pointer"
                >
                  {/* Image area */}
                  <div className={`relative h-44 bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden`}>
                    {/* Abstract visual */}
                    <div className="absolute inset-0 bg-grid opacity-30" />
                    <div className="relative z-10 text-center p-6">
                      <div className="text-4xl font-black text-white/10 select-none tracking-tighter">
                        {project.title.split(" ")[0]}
                      </div>
                    </div>
                    {/* Status */}
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full glass text-[10px] font-medium text-white border border-white/[0.1]">
                      <span className="w-1 h-1 rounded-full bg-emerald-400" />
                      {project.status}
                    </div>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                      <button className="px-4 py-2 rounded-lg glass border border-white/20 text-white text-xs font-medium flex items-center gap-1.5">
                        <ExternalLink className="w-3.5 h-3.5" /> View Live
                      </button>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5">
                    <div className={`badge text-[10px] ${accent} mb-3 border`}>{project.category}</div>
                    <h3 className="text-gray-900 dark:text-white font-semibold text-[15px] mb-2">{project.title}</h3>
                    <p className="text-gray-500 dark:text-zinc-500 text-xs leading-relaxed mb-4">{project.desc}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span key={tag} className="text-[10px] px-2 py-0.5 rounded-md bg-black/[0.05] dark:bg-white/[0.04] text-gray-500 dark:text-zinc-500 border border-black/[0.07] dark:border-white/[0.06]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className="text-gray-500 dark:text-zinc-500 text-sm mb-4">Want to see more detailed case studies?</p>
          <a
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-black/[0.1] dark:border-white/[0.1] text-gray-600 dark:text-zinc-300 hover:text-gray-900 dark:hover:text-white hover:border-black/[0.2] dark:hover:border-white/[0.2] text-sm font-medium transition-all hover:-translate-y-0.5 group"
          >
            View Full Portfolio
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
