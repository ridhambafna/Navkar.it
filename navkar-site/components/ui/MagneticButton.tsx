"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Props {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  variant?: "primary" | "ghost" | "outline";
}

export default function MagneticButton({ children, className, onClick, href, variant = "primary" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) * 0.3;
    const dy = (e.clientY - cy) * 0.3;
    setPosition({ x: dx, y: dy });
  };

  const handleMouseLeave = () => setPosition({ x: 0, y: 0 });

  const base = cn(
    "relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold text-sm cursor-pointer select-none overflow-hidden transition-all duration-300",
    variant === "primary" && "px-6 py-3 bg-sky-500 hover:bg-sky-400 text-white shadow-lg shadow-sky-500/25",
    variant === "ghost" && "px-6 py-3 text-white/80 hover:text-white",
    variant === "outline" && "px-6 py-3 border border-white/10 hover:border-sky-400/50 text-white/80 hover:text-white",
    className
  );

  const inner = (
    <motion.div
      ref={ref}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 350, damping: 25 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      className={base}
    >
      {variant === "primary" && (
        <div className="absolute inset-0 bg-gradient-to-r from-sky-400 to-sky-600 opacity-0 hover:opacity-100 transition-opacity duration-300" />
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </motion.div>
  );

  if (href) {
    return <a href={href} className="inline-block">{inner}</a>;
  }
  return inner;
}
