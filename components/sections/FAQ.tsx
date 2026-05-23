"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "Do you work with startups and small businesses?", a: "Absolutely! We love working with ambitious startups and growing businesses. We offer flexible engagement models, phased development to match budgets, and long-term partnership options to grow alongside your business." },
  { q: "What technologies do you use?", a: "Our primary stack includes Next.js, React, Node.js, Python, TypeScript, MongoDB, PostgreSQL, and Firebase. For AI projects, we work with OpenAI, Claude, LangChain, and custom ML models. We choose the best technology for your specific use case." },
  { q: "Do you provide post-launch support and maintenance?", a: "Yes, all our projects come with a 30-day free support period. After that, we offer monthly maintenance packages covering updates, security patches, performance monitoring, and dedicated technical support with guaranteed response times." },
  { q: "Can you work with our existing team or codebase?", a: "Definitely. We've helped many clients extend, refactor, or upgrade existing products. We can integrate seamlessly with your current team as embedded developers or take over specific modules. We're comfortable with most modern tech stacks." },
  { q: "Who owns the code and IP when the project is complete?", a: "You own 100% of the code, intellectual property, and all project assets upon final payment. We transfer all source code, design files, and documentation to you at project completion." },
  { q: "Do you offer design services separately from development?", a: "Yes! Our UI/UX design services include user research, wireframing, prototyping, and full design systems. We can deliver Figma files for your team to develop, or handle end-to-end design and development ourselves." },
  { q: "How do you handle project communication and updates?", a: "We use a structured communication model with weekly progress updates, shared project boards, and a dedicated point of contact. You'll always know exactly where your project stands and what's coming next." },
  { q: "Can I see examples of your previous work?", a: "Absolutely. We'll share a curated portfolio of relevant past projects during our discovery call. For certain confidential enterprise projects, we share case studies under NDA." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} id="faq" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-white dark:bg-transparent transition-colors duration-300" />
      <div className="absolute inset-0 bg-dot opacity-15" />

      <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="badge mb-5 mx-auto w-fit">FAQ</div>
          <h2 className="heading-xl text-gray-900 dark:text-white mb-4">Common Questions</h2>
          <p className="text-gray-500 dark:text-zinc-400 text-base">Everything you need to know before starting your project.</p>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                open === i
                  ? "border-purple-500/40 bg-purple-500/[0.04] dark:bg-purple-500/[0.06]"
                  : "border-black/[0.07] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.02] hover:bg-black/[0.03] dark:hover:bg-white/[0.03] hover:border-black/[0.1] dark:hover:border-purple-500/20"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 text-left"
              >
                <span className="text-gray-900 dark:text-white font-medium text-[14px] pr-4">{faq.q}</span>
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-all ${
                  open === i ? "bg-purple-500/15 text-purple-500 dark:text-purple-400" : "bg-black/[0.05] dark:bg-white/[0.05] text-gray-400 dark:text-zinc-500"
                }`}>
                  <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                    {open === i ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </motion.div>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-5 pb-5">
                      <div className="h-px bg-black/[0.06] dark:bg-white/[0.06] mb-4" />
                      <p className="text-gray-500 dark:text-zinc-400 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 text-center card rounded-2xl p-6"
        >
          <p className="text-gray-500 dark:text-zinc-400 text-sm mb-3">Still have questions?</p>
          <p className="text-gray-900 dark:text-white font-medium mb-4">We&apos;re here to help — reach out anytime.</p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <a href="mailto:theridhbafna@gmail.com" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-black/[0.1] dark:border-white/[0.1] text-gray-600 dark:text-zinc-300 hover:text-gray-900 dark:hover:text-white hover:border-black/[0.2] dark:hover:border-white/[0.2] text-sm transition-all">
              Email Us
            </a>
            <a href="https://wa.me/919766044980" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20 text-sm transition-all font-medium">
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
