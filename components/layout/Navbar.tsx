"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Sun, Moon } from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import { usePathname, useRouter } from "next/navigation";
import NavkarLogo from "@/components/ui/NavkarLogo";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "About",    href: "#about"    },
  { label: "Process",  href: "#process"  },
  { label: "FAQ",      href: "#faq"      },
  { label: "Contact",  href: "#contact"  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { isDark, toggle } = useTheme();
  const pathname = usePathname();
  const router   = useRouter();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    if (!href.startsWith("#")) return;
    if (pathname === "/") {
      // On homepage — smooth scroll
      document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth" });
    } else {
      // On any other page — navigate to homepage with the hash
      router.push(`/${href}`);
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "bg-white/90 dark:bg-[rgba(10,10,10,0.7)] backdrop-blur-[14px] border-b border-black/[0.07] dark:border-[rgba(255,255,255,0.06)] shadow-lg shadow-black/10 dark:shadow-black/50"
            : "bg-transparent dark:bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-[64px] lg:h-[72px]">

            {/* ── LOGO + BRAND NAME ── */}
            <Link href="/" className="flex items-center gap-4 group">
              <NavkarLogo height={48} />
              <span
                className="text-[22px] font-bold tracking-[0.18em] uppercase leading-none text-gray-900 dark:text-[#F5F5F7] group-hover:text-[#7C5CFF] dark:group-hover:text-[#B8A8FF] transition-colors"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif", letterSpacing: "0.18em" }}
              >
                NAVKAR<span className="text-[#7C5CFF] dark:text-[#B8A8FF]">.IT</span>
              </span>
            </Link>

            {/* ── Desktop links ── */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  onClick={() => scrollTo(link.href)}
                  className="px-4 py-2 text-[13.5px] font-medium text-zinc-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white transition-all duration-200 rounded-lg hover:bg-black/[0.05] dark:hover:bg-white/[0.05] relative group"
                >
                  {link.label}
                  <span className="absolute inset-x-3 bottom-1 h-px bg-blue-400/0 group-hover:bg-[#8B5CF6]/40 transition-all duration-200" />
                </button>
              ))}
            </div>

            {/* ── Right: theme toggle + CTA ── */}
            <div className="flex items-center gap-2.5">
              {/* Theme toggle */}
              <motion.button
                onClick={toggle}
                className="w-9 h-9 rounded-xl flex items-center justify-center text-zinc-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white bg-transparent hover:bg-black/[0.06] dark:hover:bg-white/[0.06] border border-transparent hover:border-black/[0.08] dark:hover:border-white/[0.1] transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.92, rotate: 15 }}
                aria-label="Toggle theme"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isDark ? (
                    <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.18 }}>
                      <Sun className="w-4 h-4" />
                    </motion.div>
                  ) : (
                    <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.18 }}>
                      <Moon className="w-4 h-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Let's Build CTA */}
              <motion.button
                onClick={() => scrollTo("#contact")}
                className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-[12px] text-white text-[13px] font-semibold transition-all duration-300"
                style={{
                  background: "linear-gradient(135deg, #7C5CFF 0%, #5B3DF5 100%)",
                  boxShadow: "0 0 20px rgba(124,92,255,0.25)",
                }}
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                Let&apos;s Build
                <ArrowRight className="w-3.5 h-3.5" />
              </motion.button>

              {/* Hamburger */}
              <button
                onClick={() => setOpen(!open)}
                className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-zinc-400 hover:text-white hover:bg-white/[0.06] transition-all border border-transparent hover:border-white/[0.08]"
                aria-label="Toggle menu"
              >
                <AnimatePresence mode="wait">
                  {open ? (
                    <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <X className="w-5 h-5" />
                    </motion.div>
                  ) : (
                    <motion.div key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Menu className="w-5 h-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* ── Mobile drawer ── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[98] bg-black/70 backdrop-blur-sm lg:hidden"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ x: "100%", opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: "100%", opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 bottom-0 z-[99] w-[300px] bg-white dark:bg-[#0e0e0e] border-l border-black/[0.08] dark:border-white/[0.07] lg:hidden flex flex-col shadow-2xl"
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-6 h-[64px] border-b border-black/[0.07] dark:border-white/[0.06]">
                <div className="flex items-center gap-2.5">
                  <NavkarLogo height={40} />
                <span className="text-[18px] font-bold tracking-[0.16em] uppercase leading-none text-gray-900 dark:text-[#F5F5F7]">
                  NAVKAR<span className="text-[#7C5CFF] dark:text-[#B8A8FF]">.IT</span>
                </span>
                </div>
                <button
                  onClick={() => setOpen(false)}
                  className="text-zinc-400 dark:text-zinc-500 hover:text-gray-900 dark:hover:text-white w-8 h-8 flex items-center justify-center rounded-lg hover:bg-black/[0.05] dark:hover:bg-white/[0.05] transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer links */}
              <div className="flex-1 overflow-y-auto py-5 px-3">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    onClick={() => scrollTo(link.href)}
                    className="w-full text-left px-4 py-3.5 text-[14px] font-medium text-zinc-500 dark:text-zinc-400 hover:text-gray-900 dark:hover:text-white hover:bg-black/[0.05] dark:hover:bg-white/[0.05] rounded-xl transition-all flex items-center justify-between group"
                  >
                    {link.label}
                    <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all" />
                  </motion.button>
                ))}
              </div>

              {/* Drawer CTA */}
              <div className="p-4 border-t border-black/[0.07] dark:border-white/[0.06]">
                <button
                  onClick={() => scrollTo("#contact")}
                  className="w-full py-3.5 rounded-[12px] text-white text-[14px] font-semibold transition-all flex items-center justify-center gap-2"
                  style={{ background: "linear-gradient(135deg, #7C5CFF 0%, #5B3DF5 100%)", boxShadow: "0 0 24px rgba(124,92,255,0.25)" }}
                >
                  Start a Project
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
