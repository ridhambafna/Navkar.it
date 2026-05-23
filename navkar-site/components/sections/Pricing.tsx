"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "₹15,000",
    note: "One-time",
    desc: "For individuals and small businesses going online for the first time.",
    features: ["Up to 5 pages", "Mobile responsive", "Basic SEO setup", "Contact form", "1 month support"],
    cta: "Get Started",
    highlight: false,
  },
  {
    name: "Business",
    price: "₹45,000",
    note: "One-time",
    desc: "For growing businesses that need a powerful, full-featured digital presence.",
    features: ["Up to 15 pages", "Custom UI design", "Advanced SEO", "CMS integration", "Analytics setup", "3 months support"],
    cta: "Start Building",
    highlight: true,
    badge: "Most Popular",
  },
  {
    name: "Premium",
    price: "₹1,20,000",
    note: "One-time",
    desc: "For ambitious brands that need a complete custom digital solution.",
    features: ["Unlimited pages", "Custom web app", "AI integrations", "API connections", "6 months support", "Priority deployment"],
    cta: "Go Premium",
    highlight: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    note: "Tailored scope",
    desc: "For organizations needing ERP, CRM, SaaS platforms, or large-scale builds.",
    features: ["Dedicated team", "Full custom scope", "SLA support", "Security audits", "On-site training", "White-label options"],
    cta: "Contact Us",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 lg:py-32 border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-14"
        >
          <div className="badge mb-5">Transparent Pricing</div>
          <h2 className="heading-xl text-white mb-4">
            Simple, honest<br /><span className="text-zinc-500">pricing.</span>
          </h2>
          <p className="text-zinc-500 text-[15px]">No hidden fees. No surprises. Just fair pricing for world-class work.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`relative flex flex-col card card-hover rounded-2xl p-6 ${
                plan.highlight ? "border-blue-500/20 bg-blue-500/[0.03]" : ""
              }`}
            >
              {plan.badge && (
                <div className="absolute -top-2.5 left-5 text-[11px] font-semibold bg-blue-500 text-white px-2.5 py-0.5 rounded-full">
                  {plan.badge}
                </div>
              )}

              <div className="mb-5">
                <div className="text-[13px] font-semibold text-white mb-1">{plan.name}</div>
                <div className="text-[11px] text-zinc-600">{plan.desc}</div>
              </div>

              <div className="mb-6">
                <div className="text-[28px] font-bold text-white tracking-tight">{plan.price}</div>
                <div className="text-[11px] text-zinc-600 mt-0.5">{plan.note}</div>
              </div>

              <ul className="space-y-2.5 flex-1 mb-6">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-zinc-500">
                    <Check className="w-3.5 h-3.5 text-zinc-600 mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <motion.button
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                className={`group w-full py-2.5 rounded-xl text-[13px] font-medium flex items-center justify-center gap-1.5 transition-all duration-200 ${
                  plan.highlight
                    ? "bg-white text-black hover:bg-zinc-100"
                    : "border border-white/[0.07] text-zinc-400 hover:text-white hover:border-white/20"
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                {plan.cta}
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </motion.button>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center text-[13px] text-zinc-700"
        >
          All prices are starting points. Every project is scoped to your exact needs.{" "}
          <button onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })} className="text-zinc-500 hover:text-white underline underline-offset-2 transition-colors">
            Get a custom quote →
          </button>
        </motion.p>
      </div>
    </section>
  );
}
