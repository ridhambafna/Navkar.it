"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Rocket, Sparkles, Shield, Scale, DollarSign, Headphones, Clock, Cpu, Target, Wrench } from "lucide-react";

const features = [
  { icon: Rocket, title: "Fast Delivery", desc: "Agile development with sprint-based delivery. Launch in weeks, not months.", color: "text-sky-400", bg: "bg-sky-500/10" },
  { icon: Sparkles, title: "Modern UI/UX", desc: "Award-worthy design that creates memorable brand experiences.", color: "text-violet-400", bg: "bg-violet-500/10" },
  { icon: Cpu, title: "AI-Powered Solutions", desc: "Leverage cutting-edge AI to automate, analyze, and accelerate growth.", color: "text-emerald-400", bg: "bg-emerald-500/10" },
  { icon: Scale, title: "Scalable Systems", desc: "Architecture designed to grow with your business — from 100 to 10M users.", color: "text-amber-400", bg: "bg-amber-500/10" },
  { icon: Target, title: "Startup-Friendly", desc: "MVP-first approach, lean iterations, and startup-ready pricing.", color: "text-pink-400", bg: "bg-pink-500/10" },
  { icon: DollarSign, title: "Affordable Pricing", desc: "World-class quality at competitive pricing with flexible payment plans.", color: "text-lime-400", bg: "bg-lime-500/10" },
  { icon: Wrench, title: "End-to-End Service", desc: "From ideation to launch — strategy, design, dev, and deployment.", color: "text-cyan-400", bg: "bg-cyan-500/10" },
  { icon: Headphones, title: "Maintenance & Support", desc: "Dedicated support teams ensuring 99.9% uptime and rapid issue resolution.", color: "text-orange-400", bg: "bg-orange-500/10" },
  { icon: Shield, title: "Future-Ready Tech", desc: "Built with the latest technologies to stay ahead of the curve.", color: "text-indigo-400", bg: "bg-indigo-500/10" },
  { icon: Clock, title: "Business-Focused", desc: "We measure success by your ROI, not lines of code or story points.", color: "text-rose-400", bg: "bg-rose-500/10" },
];

const stats = [
  { value: 1200, suffix: "+", label: "Projects Delivered", color: "text-sky-400" },
  { value: 500, suffix: "+", label: "Happy Clients", color: "text-violet-400" },
  { value: 150, suffix: "+", label: "AI Integrations", color: "text-emerald-400" },
  { value: 800, suffix: "+", label: "Websites Built", color: "text-amber-400" },
  { value: 200, suffix: "+", label: "Apps Developed", color: "text-pink-400" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 2000;
    const step = value / (duration / 16);
    let current = 0;
    const timer = setInterval(() => {
      current += step;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function WhyUs() {
  return (
    <section id="about" className="relative py-24 lg:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#020408] via-[#070d1a] to-[#020408]" />
      <div className="absolute inset-0 dot-grid opacity-30" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-violet-500/20 mb-6">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            <span className="text-sm text-violet-300/70 font-medium">Why Navkar.it</span>
          </div>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-4">
            <span className="text-white">Built For </span>
            <span className="text-gradient">Winners.</span>
          </h2>
          <p className="text-base lg:text-lg text-white/40 max-w-2xl mx-auto">
            We don&apos;t just build products — we engineer digital growth engines.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-16"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="glass-card rounded-2xl p-5 text-center border border-white/5"
            >
              <div className={`text-3xl lg:text-4xl font-black ${stat.color} mb-1`}>
                <Counter value={stat.value} suffix={stat.suffix} />
              </div>
              <div className="text-xs text-white/40 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="group glass-card rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-10 h-10 rounded-xl ${feature.bg} flex items-center justify-center mb-4`}>
                  <Icon className={`w-5 h-5 ${feature.color}`} />
                </div>
                <h3 className="text-sm font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{feature.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
