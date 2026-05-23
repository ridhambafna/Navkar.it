"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Bot, MessageSquare, Zap, BarChart3, Link2, Cpu, ArrowRight, Sparkles } from "lucide-react";

const aiSolutions = [
  {
    icon: Bot,
    title: "AI Chatbots",
    desc: "Intelligent conversational AI that handles customer queries 24/7 with human-level accuracy.",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
  },
  {
    icon: MessageSquare,
    title: "WhatsApp AI",
    desc: "Automate customer communication via WhatsApp with smart AI workflows and instant responses.",
    color: "text-green-400",
    bg: "bg-green-500/10",
    border: "border-green-500/20",
  },
  {
    icon: Zap,
    title: "AI Automation",
    desc: "Eliminate repetitive tasks with intelligent automation that learns and improves over time.",
    color: "text-amber-400",
    bg: "bg-amber-500/10",
    border: "border-amber-500/20",
  },
  {
    icon: Cpu,
    title: "Customer Support AI",
    desc: "Reduce support costs by 80% with AI that resolves tickets instantly and escalates when needed.",
    color: "text-sky-400",
    bg: "bg-sky-500/10",
    border: "border-sky-500/20",
  },
  {
    icon: BarChart3,
    title: "AI Recommendations",
    desc: "Personalized product recommendations and content delivery powered by machine learning.",
    color: "text-pink-400",
    bg: "bg-pink-500/10",
    border: "border-pink-500/20",
  },
  {
    icon: Link2,
    title: "AI Integrations",
    desc: "Seamlessly integrate OpenAI, Claude, Gemini, and other AI models into your existing workflows.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
  },
];

export default function AISection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="ai" className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#020408] to-[#020408]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(124,58,237,0.06),transparent)]" />
        <div className="absolute inset-0 grid-bg opacity-50" />
      </div>

      {/* Animated glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-violet-500/[0.04] blur-3xl animate-float-d1" />
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] rounded-full bg-sky-500/[0.04] blur-3xl animate-float-d2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-violet-500/20 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-violet-400" />
              <span className="text-sm text-violet-300/70 font-medium">AI-Powered Solutions</span>
            </div>

            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight mb-6">
              <span className="text-white">AI Solutions For</span>
              <br />
              <span className="text-gradient">Modern Businesses.</span>
            </h2>

            <p className="text-base lg:text-lg text-white/40 mb-8 leading-relaxed">
              We integrate cutting-edge artificial intelligence into your business operations,
              automating workflows, enhancing customer experiences, and unlocking data-driven growth.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {["GPT-4o", "Claude 3.5", "Gemini Pro", "LangChain", "RAG", "Fine-tuning"].map((tech) => (
                <span key={tech} className="px-3 py-1.5 rounded-full glass border border-violet-500/20 text-xs text-violet-300/70 font-medium">
                  {tech}
                </span>
              ))}
            </div>

            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm transition-all duration-300 shadow-xl shadow-violet-500/25"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              Explore AI Solutions
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          {/* Right: AI cards grid */}
          <motion.div
            ref={ref}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {aiSolutions.map((sol, i) => {
              const Icon = sol.icon;
              return (
                <motion.div
                  key={sol.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className={`group glass-card rounded-2xl p-5 border ${sol.border} hover:border-opacity-60 transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className={`w-10 h-10 rounded-xl ${sol.bg} flex items-center justify-center mb-3`}>
                    <Icon className={`w-5 h-5 ${sol.color}`} />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1.5">{sol.title}</h3>
                  <p className="text-xs text-white/40 leading-relaxed">{sol.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Bottom CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 glass-card rounded-3xl p-8 lg:p-12 border border-violet-500/20 bg-gradient-to-br from-violet-500/5 to-sky-500/5 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_50%,rgba(124,58,237,0.08),transparent)]" />
          <div className="relative text-center">
            <h3 className="text-2xl lg:text-4xl font-black text-white mb-4">
              Ready to Supercharge With AI?
            </h3>
            <p className="text-white/40 mb-8 max-w-2xl mx-auto">
              Join 150+ businesses already using Navkar.it AI solutions to automate operations, cut costs, and accelerate growth.
            </p>
            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" }); }}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-violet-600 to-sky-600 text-white font-bold transition-all duration-300 hover:opacity-90 hover:shadow-2xl hover:shadow-violet-500/25"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              <Sparkles className="w-4 h-4" />
              Start Your AI Journey
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
