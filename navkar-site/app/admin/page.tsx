"use client";

import { useFlags } from "@/context/FlagsContext";
import { motion } from "framer-motion";
import { Settings, Eye, EyeOff, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { FeatureFlags } from "@/lib/flags";

const flagConfig: { key: keyof FeatureFlags; label: string; desc: string }[] = [
  { key: "portfolio", label: "Portfolio Section", desc: "Show the portfolio / selected work section on the homepage and add Portfolio link to navbar." },
  { key: "testimonials", label: "Client Stories Section", desc: "Show the client testimonials section on the homepage and add Client Stories link to navbar." },
  { key: "pricing", label: "Pricing Section", desc: "Show the pricing plans section on the homepage and add Pricing link to navbar." },
];

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <button
      onClick={onChange}
      className={`relative w-10 h-5 rounded-full transition-colors duration-200 flex-shrink-0 ${on ? "bg-white" : "bg-white/10"}`}
    >
      <motion.div
        className={`absolute top-0.5 w-4 h-4 rounded-full ${on ? "bg-black" : "bg-white/30"}`}
        animate={{ x: on ? 22 : 2 }}
        transition={{ type: "spring", stiffness: 500, damping: 35 }}
      />
    </button>
  );
}

export default function AdminPage() {
  const { flags, setFlag } = useFlags();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      <div className="max-w-2xl mx-auto px-5 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center">
              <span className="text-black font-black text-sm">N</span>
            </div>
            <span className="font-bold text-[15px] text-white">Navkar<span className="text-zinc-500">.it</span></span>
          </div>

          <div className="flex items-center gap-3 mb-2">
            <Settings className="w-5 h-5 text-zinc-500" />
            <h1 className="text-[24px] font-bold text-white">Admin Panel</h1>
          </div>
          <p className="text-zinc-500 text-[14px]">
            Toggle features on and off. Changes apply immediately and persist across sessions.
          </p>
        </motion.div>

        {/* Feature Flags */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-3 mb-10"
        >
          <div className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider mb-4">
            Feature Flags
          </div>

          {flagConfig.map((flag) => (
            <div
              key={flag.key}
              className="flex items-start sm:items-center justify-between gap-4 p-5 bg-white/[0.02] border border-white/[0.06] rounded-xl hover:border-white/10 transition-colors"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {flags[flag.key] ? (
                    <Eye className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  ) : (
                    <EyeOff className="w-3.5 h-3.5 text-zinc-600 flex-shrink-0" />
                  )}
                  <span className="text-[14px] font-semibold text-white">{flag.label}</span>
                  <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                    flags[flag.key]
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "bg-white/[0.04] text-zinc-600 border border-white/[0.06]"
                  }`}>
                    {flags[flag.key] ? "ON" : "OFF"}
                  </span>
                </div>
                <p className="text-[12.5px] text-zinc-600 leading-relaxed">{flag.desc}</p>
              </div>
              <Toggle on={flags[flag.key]} onChange={() => setFlag(flag.key, !flags[flag.key])} />
            </div>
          ))}
        </motion.div>

        {/* Current state summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="p-5 bg-white/[0.02] border border-white/[0.06] rounded-xl mb-8"
        >
          <div className="text-[11px] font-semibold text-zinc-600 uppercase tracking-wider mb-3">Current State</div>
          <div className="font-mono text-[12px] text-zinc-500 space-y-1">
            {flagConfig.map((f) => (
              <div key={f.key}>
                <span className="text-zinc-700">{f.key}:</span>{" "}
                <span className={flags[f.key] ? "text-emerald-400" : "text-zinc-600"}>
                  {flags[f.key] ? "true" : "false"}
                </span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-white text-black text-[13px] font-semibold hover:bg-zinc-100 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            View Homepage
          </Link>
          <Link
            href="/services"
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-white/[0.07] text-zinc-400 hover:text-white hover:border-white/20 text-[13px] font-medium transition-all"
          >
            View All Services
          </Link>
        </div>
      </div>
    </div>
  );
}
