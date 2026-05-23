"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 2500);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 20 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="fixed bottom-6 right-6 z-[500] flex flex-col items-end gap-3"
        >
          {/* Popup card */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 10, originX: 1, originY: 1 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                transition={{ type: "spring", stiffness: 350, damping: 25 }}
                className="glass rounded-2xl p-4 shadow-2xl w-[260px]"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-4.5 h-4.5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-white text-sm font-semibold">Chat with us</div>
                    <div className="text-zinc-400 text-xs">Typically replies in minutes</div>
                  </div>
                  <button
                    onClick={() => setExpanded(false)}
                    className="ml-auto text-zinc-600 hover:text-zinc-300 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-zinc-400 text-xs mb-3 leading-relaxed">
                  Have a project in mind? Let&apos;s discuss it on WhatsApp — quick, easy, no commitments.
                </p>
                <a
                  href="https://wa.me/919766044980?text=Hi%20Navkar.it!%20I%20want%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white text-sm font-semibold text-center transition-colors"
                >
                  Start Conversation
                </a>
              </motion.div>
            )}
          </AnimatePresence>

          {/* WhatsApp button */}
          <motion.button
            onClick={() => setExpanded(!expanded)}
            className="w-[54px] h-[54px] rounded-2xl bg-emerald-500 hover:bg-emerald-400 flex items-center justify-center shadow-xl shadow-emerald-500/30 transition-colors relative"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <AnimatePresence mode="wait">
              {expanded ? (
                <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <X className="w-5 h-5 text-white" />
                </motion.div>
              ) : (
                <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                  <MessageCircle className="w-5 h-5 text-white" />
                </motion.div>
              )}
            </AnimatePresence>
            {/* Pulse ring */}
            {!expanded && (
              <motion.span
                className="absolute inset-0 rounded-2xl border-2 border-emerald-400"
                animate={{ scale: [1, 1.35, 1.35], opacity: [0.6, 0, 0] }}
                transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
              />
            )}
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
