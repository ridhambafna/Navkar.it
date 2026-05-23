"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  { name: "Arjun Sharma", role: "CEO, FinVault", company: "FinTech Startup", rating: 5, text: "Navkar.it completely transformed our digital presence. The team's attention to detail, technical expertise, and proactive communication was unlike anything we'd experienced before. Our dashboard is lightning fast and our users love it.", initials: "AS", color: "from-blue-500 to-indigo-600" },
  { name: "Priya Mehta", role: "Founder, LuxStore", company: "Fashion E-commerce", rating: 5, text: "We went from zero to ₹10L in monthly sales within 3 months of launching our Navkar.it-built platform. The UI is stunning, the mobile experience is flawless, and the Stripe integration worked perfectly from day one.", initials: "PM", color: "from-pink-500 to-rose-600" },
  { name: "Dr. Rahul Patel", role: "CTO, MediConnect", company: "Healthcare SaaS", rating: 5, text: "Building a HIPAA-compliant healthcare platform requires immense attention to security. Navkar.it delivered on every requirement. Their knowledge of modern architecture is exceptional. Highly recommend for any complex project.", initials: "RP", color: "from-emerald-500 to-teal-600" },
  { name: "Sneha Joshi", role: "Product Manager, Nexus", company: "B2B SaaS", rating: 5, text: "From the first discovery call to post-launch support, Navkar.it was a world-class partner. They built our entire SaaS platform in 4 months — on time, on budget. The AI features they integrated blew our investors away.", initials: "SJ", color: "from-violet-500 to-purple-600" },
  { name: "Karan Agarwal", role: "Founder, RideNow", company: "On-demand Mobility", rating: 5, text: "The mobile app Navkar.it built for us has 4.8 stars on both app stores. Real-time tracking works flawlessly, the UI is gorgeous, and the codebase is clean enough that our internal team can maintain it easily.", initials: "KA", color: "from-amber-500 to-orange-600" },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);
  const t = testimonials[current];

  return (
    <section ref={ref} id="testimonials" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gray-50 dark:bg-[#0a0a0a] border-y border-black/[0.06] dark:border-white/[0.05] transition-colors duration-300" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.05),transparent)]" />

      <div className="max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <div className="badge badge-purple mb-5 mx-auto w-fit">Client Stories</div>
          <h2 className="heading-xl text-gray-900 dark:text-white mb-4">Loved By Founders</h2>
          <p className="text-gray-500 dark:text-zinc-400 text-base">Real stories from real clients who trusted us with their vision.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="relative"
        >
          <div className="card rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${t.color} opacity-[0.04] rounded-full blur-3xl`} />

            <div className="mb-6">
              <Quote className="w-8 h-8 text-black/10 dark:text-white/10" />
            </div>

            <div className="flex items-center gap-1 mb-5">
              {Array.from({ length: t.rating }).map((_, i) => (
                <svg key={i} className="w-4 h-4 text-amber-400 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.p
                key={current}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                className="text-gray-900 dark:text-white text-lg md:text-xl leading-relaxed font-medium mb-8 max-w-3xl"
              >
                &ldquo;{t.text}&rdquo;
              </motion.p>
            </AnimatePresence>

            <AnimatePresence mode="wait">
              <motion.div
                key={`author-${current}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-4"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${t.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                  <span className="text-white font-bold text-sm">{t.initials}</span>
                </div>
                <div>
                  <div className="text-gray-900 dark:text-white font-semibold">{t.name}</div>
                  <div className="text-gray-500 dark:text-zinc-400 text-sm">{t.role}</div>
                  <div className="text-gray-400 dark:text-zinc-600 text-xs">{t.company}</div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-3 mt-8">
              <button onClick={prev} className="w-10 h-10 rounded-xl border border-black/[0.1] dark:border-white/[0.1] flex items-center justify-center text-gray-400 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white hover:border-black/[0.2] dark:hover:border-white/[0.2] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-all">
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button onClick={next} className="w-10 h-10 rounded-xl border border-black/[0.1] dark:border-white/[0.1] flex items-center justify-center text-gray-400 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white hover:border-black/[0.2] dark:hover:border-white/[0.2] hover:bg-black/[0.04] dark:hover:bg-white/[0.05] transition-all">
                <ChevronRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 ml-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`transition-all duration-300 rounded-full ${
                      i === current ? "w-5 h-1.5 bg-gray-900 dark:bg-white" : "w-1.5 h-1.5 bg-black/20 dark:bg-white/20 hover:bg-black/40 dark:hover:bg-white/40"
                    }`}
                  />
                ))}
              </div>

              <div className="ml-auto text-gray-400 dark:text-zinc-600 text-xs">
                {current + 1} / {testimonials.length}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 mt-6">
            {testimonials.map((item, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center transition-all duration-300 ${
                  i === current ? "scale-110 shadow-lg opacity-100" : "scale-90 opacity-40 hover:opacity-70"
                }`}
              >
                <span className="text-white font-bold text-xs">{item.initials}</span>
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
