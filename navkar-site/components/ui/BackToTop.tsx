"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          onClick={scrollTop}
          aria-label="Back to top"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.92 }}
          className="fixed bottom-24 right-5 z-40 w-11 h-11 rounded-full flex items-center justify-center
            bg-gradient-to-br from-purple-600 to-indigo-600
            shadow-lg shadow-purple-500/30
            text-white
            border border-purple-400/20
            hover:shadow-purple-500/50
            transition-shadow duration-300"
        >
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-purple-500/30 animate-ping opacity-60 pointer-events-none" />
          <ArrowUp className="w-4.5 h-4.5 relative z-10" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
