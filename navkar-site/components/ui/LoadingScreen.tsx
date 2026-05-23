"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import NavkarLogo from "@/components/ui/NavkarLogo";

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.45 }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#F8F8FC] dark:bg-[#0B0B0F] transition-colors"
        >
          {/* Subtle glow */}
          <div className="absolute inset-0 pointer-events-none"
            style={{ background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(124,92,255,0.08), transparent)" }} />

          <div className="relative flex flex-col items-center">
            {/* Logo */}
            <motion.div
              initial={{ scale: 0.75, opacity: 0 }}
              animate={{ scale: 1,    opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-4 mb-8"
            >
              <NavkarLogo height={90} />
              <span className="text-[15px] font-semibold tracking-[0.28em] uppercase text-gray-900 dark:text-[#F5F5F7]">
                NAVKAR<span className="text-[#7C5CFF] dark:text-[#B8A8FF]">.IT</span>
              </span>
            </motion.div>

            {/* Progress bar */}
            <div className="w-36 h-[2px] bg-black/[0.07] dark:bg-white/[0.07] rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: "linear-gradient(90deg, #7C5CFF 0%, #B8A8FF 100%)" }}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: [0.4, 0, 0.2, 1] }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
