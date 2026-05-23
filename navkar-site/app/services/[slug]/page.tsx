import { notFound } from "next/navigation";
import Link from "next/link";
import { getServiceBySlug, getAllSlugs } from "@/lib/services";
import {
  Globe, ShoppingCart, Bot, Smartphone, Cog, Database,
  Cpu, MessageSquare, Link2, Layout, FileText, Rocket,
  ArrowRight, Check, ChevronDown, ArrowLeft, Zap, Shield, Star
} from "lucide-react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import ServicePageExtras from "@/components/ui/ServicePageExtras";

interface Props { params: Promise<{ slug: string }> }

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Globe, ShoppingCart, Bot, Smartphone, Cog, Database,
  Cpu, MessageSquare, Link2, Layout, FileText, Rocket,
};

const accentMap: Record<string, {
  gradient: string;
  glow: string;
  badge: string;
  border: string;
  text: string;
  bg: string;
  checkBg: string;
  buttonGrad: string;
}> = {
  blue:    { gradient: "from-blue-600 to-indigo-700",    glow: "rgba(59,130,246,0.3)",   badge: "text-blue-400 bg-blue-500/10 border-blue-500/20",   border: "border-blue-500/20",  text: "text-blue-400",  bg: "bg-blue-500/10",    checkBg: "bg-blue-500/15",   buttonGrad: "from-blue-600 to-indigo-600"   },
  emerald: { gradient: "from-emerald-600 to-teal-700",   glow: "rgba(16,185,129,0.3)",   badge: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20", border: "border-emerald-500/20", text: "text-emerald-400", bg: "bg-emerald-500/10", checkBg: "bg-emerald-500/15", buttonGrad: "from-emerald-600 to-teal-600"   },
  violet:  { gradient: "from-violet-600 to-purple-700",  glow: "rgba(139,92,246,0.3)",   badge: "text-violet-400 bg-violet-500/10 border-violet-500/20", border: "border-violet-500/20", text: "text-violet-400", bg: "bg-violet-500/10",  checkBg: "bg-violet-500/15",  buttonGrad: "from-violet-600 to-purple-600" },
  pink:    { gradient: "from-pink-600 to-rose-700",      glow: "rgba(236,72,153,0.3)",   badge: "text-pink-400 bg-pink-500/10 border-pink-500/20",     border: "border-pink-500/20",  text: "text-pink-400",  bg: "bg-pink-500/10",    checkBg: "bg-pink-500/15",   buttonGrad: "from-pink-600 to-rose-600"     },
  amber:   { gradient: "from-amber-600 to-orange-700",   glow: "rgba(245,158,11,0.3)",   badge: "text-amber-400 bg-amber-500/10 border-amber-500/20",  border: "border-amber-500/20", text: "text-amber-400", bg: "bg-amber-500/10",   checkBg: "bg-amber-500/15",  buttonGrad: "from-amber-600 to-orange-600"  },
  indigo:  { gradient: "from-indigo-600 to-blue-700",    glow: "rgba(99,102,241,0.3)",   badge: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20", border: "border-indigo-500/20", text: "text-indigo-400", bg: "bg-indigo-500/10", checkBg: "bg-indigo-500/15", buttonGrad: "from-indigo-600 to-blue-600"   },
  green:   { gradient: "from-green-600 to-emerald-700",  glow: "rgba(34,197,94,0.3)",    badge: "text-green-400 bg-green-500/10 border-green-500/20",  border: "border-green-500/20", text: "text-green-400", bg: "bg-green-500/10",   checkBg: "bg-green-500/15",  buttonGrad: "from-green-600 to-emerald-600" },
  cyan:    { gradient: "from-cyan-600 to-blue-700",      glow: "rgba(6,182,212,0.3)",    badge: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",     border: "border-cyan-500/20",  text: "text-cyan-400",  bg: "bg-cyan-500/10",    checkBg: "bg-cyan-500/15",   buttonGrad: "from-cyan-600 to-blue-600"     },
  orange:  { gradient: "from-orange-600 to-red-700",     glow: "rgba(249,115,22,0.3)",   badge: "text-orange-400 bg-orange-500/10 border-orange-500/20", border: "border-orange-500/20", text: "text-orange-400", bg: "bg-orange-500/10", checkBg: "bg-orange-500/15", buttonGrad: "from-orange-600 to-red-600"    },
  teal:    { gradient: "from-teal-600 to-cyan-700",      glow: "rgba(20,184,166,0.3)",   badge: "text-teal-400 bg-teal-500/10 border-teal-500/20",     border: "border-teal-500/20",  text: "text-teal-400",  bg: "bg-teal-500/10",    checkBg: "bg-teal-500/15",   buttonGrad: "from-teal-600 to-cyan-600"     },
  rose:    { gradient: "from-rose-600 to-pink-700",      glow: "rgba(244,63,94,0.3)",    badge: "text-rose-400 bg-rose-500/10 border-rose-500/20",     border: "border-rose-500/20",  text: "text-rose-400",  bg: "bg-rose-500/10",    checkBg: "bg-rose-500/15",   buttonGrad: "from-rose-600 to-pink-600"     },
  yellow:  { gradient: "from-yellow-600 to-amber-700",   glow: "rgba(234,179,8,0.3)",    badge: "text-yellow-400 bg-yellow-500/10 border-yellow-500/20", border: "border-yellow-500/20", text: "text-yellow-400", bg: "bg-yellow-500/10", checkBg: "bg-yellow-500/15", buttonGrad: "from-yellow-600 to-amber-600"  },
};

const defaultAccent = accentMap.violet;

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) return { title: "Service Not Found" };
  return {
    title: `${svc.title} — Navkar.it`,
    description: svc.description,
    openGraph: { title: `${svc.title} — Navkar.it`, description: svc.description },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const svc = getServiceBySlug(slug);
  if (!svc) notFound();

  const Icon = iconMap[svc.icon] ?? Globe;
  const accent = accentMap[svc.accentColor] ?? defaultAccent;

  return (
    <div className="min-h-screen bg-white dark:bg-[#0B0B0F] text-gray-900 dark:text-white">
      <ServicePageExtras />
      {/* Global dark bg gradient — matches site body, no grid */}
      <div className="fixed inset-0 pointer-events-none hidden dark:block" style={{ zIndex: 0 }}>
        <div className="absolute inset-0" style={{
          background: `radial-gradient(circle at top left, rgba(124,92,255,0.16), transparent 35%), radial-gradient(circle at bottom right, rgba(124,92,255,0.12), transparent 30%), linear-gradient(180deg, #0B0B0F 0%, #15131A 100%)`
        }} />
<div className="absolute inset-0" style={{
          background: `radial-gradient(ellipse 120% 100% at 50% 50%, transparent 40%, rgba(10,8,20,0.7) 100%)`
        }} />
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <Navbar />

        {/* ── HERO ── */}
        <section className="relative pt-28 pb-20 overflow-hidden">
          {/* Hero bg */}
          <div className="absolute inset-0 bg-gray-50 dark:bg-transparent">
            <div className={`absolute top-0 left-0 right-0 h-[500px] opacity-0 dark:opacity-100`}
              style={{ background: `radial-gradient(ellipse 70% 60% at 50% -10%, ${accent.glow.replace("0.3", "0.15")}, transparent)` }} />
          </div>

          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            {/* Back nav */}
            <Link href="/services" className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-[#8A8A95] hover:text-gray-900 dark:hover:text-white mb-10 transition-colors group">
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
              All Services
            </Link>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Left — Content */}
              <div>
                {/* Badge */}
                <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border text-[11px] font-semibold uppercase tracking-widest mb-6 ${accent.badge}`}>
                  <Icon className="w-3.5 h-3.5" />
                  {svc.title}
                </div>

                <h1 className="heading-xl text-gray-900 dark:text-white mb-5">
                  {svc.title}
                </h1>

                <p className="text-lg text-gray-500 dark:text-[#C4C4CC] font-light leading-relaxed mb-4 italic">
                  &ldquo;{svc.tagline}&rdquo;
                </p>

                <p className="text-[15px] text-gray-500 dark:text-[#8A8A95] leading-relaxed mb-8 max-w-lg">
                  {svc.description}
                </p>

                {/* Quick trust signals */}
                <div className="flex flex-wrap gap-3 mb-8">
                  {[
                    { icon: Zap, label: "Fast delivery" },
                    { icon: Shield, label: "Secure & reliable" },
                    { icon: Star, label: "Premium quality" },
                  ].map(({ icon: TrustIcon, label }) => (
                    <div key={label} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/[0.04] dark:bg-white/[0.04] border border-black/[0.07] dark:border-white/[0.07] text-xs text-gray-500 dark:text-[#8A8A95]">
                      <TrustIcon className={`w-3 h-3 ${accent.text}`} />
                      {label}
                    </div>
                  ))}
                </div>

                {/* CTAs */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/#contact"
                    className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r ${accent.buttonGrad} text-white text-[14px] font-semibold shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl group`}
                    style={{ boxShadow: `0 8px 32px ${accent.glow}` }}
                  >
                    Book Free Consultation
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                  <Link
                    href="/services"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-black/[0.1] dark:border-white/[0.1] text-gray-600 dark:text-[#C4C4CC] hover:text-gray-900 dark:hover:text-white hover:border-black/[0.2] dark:hover:border-purple-500/30 text-[14px] transition-all hover:-translate-y-0.5"
                  >
                    View All Services
                  </Link>
                </div>
              </div>

              {/* Right — Visual card */}
              <div className="hidden lg:block">
                <div className="relative">
                  <div className={`rounded-3xl p-8 border ${accent.border} bg-gradient-to-br ${accent.gradient} bg-opacity-10 relative overflow-hidden`}
                    style={{ background: `linear-gradient(135deg, ${accent.glow.replace("0.3","0.06")} 0%, transparent 100%)`, borderColor: accent.glow.replace("0.3","0.25") }}>
                    {/* Decorative grid */}

                    {/* Big icon */}
                    <div className={`w-24 h-24 rounded-3xl ${accent.bg} flex items-center justify-center mb-6 relative`}
                      style={{ boxShadow: `0 0 40px ${accent.glow}` }}>
                      <Icon className={`w-12 h-12 ${accent.text}`} />
                    </div>

                    <h3 className="text-gray-900 dark:text-white text-2xl font-bold mb-2">{svc.title}</h3>
                    <p className="text-gray-500 dark:text-[#C4C4CC] text-sm mb-6 leading-relaxed">{svc.tagline}</p>

                    {/* Feature pills */}
                    <div className="flex flex-wrap gap-2">
                      {svc.features.slice(0, 4).map((f) => (
                        <span key={f.title} className={`text-[11px] px-2.5 py-1 rounded-lg ${accent.bg} ${accent.text} border ${accent.border} font-medium`}>
                          {f.title}
                        </span>
                      ))}
                    </div>

                    {/* Floating badge */}
                    <div className="absolute top-5 right-5 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/30 backdrop-blur-sm text-[10px] font-medium text-white border border-white/10">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Available Now
                    </div>
                  </div>

                  {/* Glow blur */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-3/4 h-16 rounded-full blur-2xl opacity-40"
                    style={{ background: `radial-gradient(ellipse, ${accent.glow}, transparent)` }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FEATURES ── */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gray-50 dark:bg-[rgba(21,19,26,0.60)] border-y border-black/[0.06] dark:border-[rgba(255,255,255,0.06)]" />

          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            <div className="text-center mb-12">
              <div className={`badge mb-4 mx-auto w-fit ${accent.badge}`}>What&apos;s Included</div>
              <h2 className="heading-lg text-gray-900 dark:text-white mb-3">
                Everything in the package
              </h2>
              <p className="text-gray-500 dark:text-[#8A8A95] text-base max-w-xl mx-auto">
                A comprehensive suite of deliverables built for real business impact.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {svc.features.map((f, i) => (
                <div key={f.title}
                  className={`group p-6 rounded-2xl border ${accent.border} bg-black/[0.02] dark:bg-white/[0.02] hover:bg-black/[0.04] dark:hover:bg-white/[0.03] transition-all duration-300 hover:-translate-y-1`}
                  style={{ animationDelay: `${i * 0.08}s` }}>
                  <div className={`w-9 h-9 rounded-xl ${accent.checkBg} border ${accent.border} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Check className={`w-4 h-4 ${accent.text}`} />
                  </div>
                  <h3 className="text-gray-900 dark:text-white font-semibold text-[14px] mb-2">{f.title}</h3>
                  <p className="text-gray-500 dark:text-[#8A8A95] text-[12.5px] leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── PROCESS ── */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-transparent" />

          <div className="max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            <div className="text-center mb-12">
              <div className="badge mb-4 mx-auto w-fit">Our Process</div>
              <h2 className="heading-lg text-gray-900 dark:text-white mb-3">How we deliver it</h2>
              <p className="text-gray-500 dark:text-[#8A8A95] text-base max-w-xl mx-auto">
                A structured, transparent workflow with clear milestones at every stage.
              </p>
            </div>

            <div className="relative">
              {/* Connecting line */}
              <div className={`absolute left-[28px] top-10 bottom-10 w-px bg-gradient-to-b from-transparent via-purple-500/20 to-transparent hidden lg:block`} />

              <div className="space-y-4">
                {svc.process.map((step, i) => (
                  <div key={step.step} className={`group flex gap-6 p-5 rounded-2xl border border-black/[0.06] dark:border-white/[0.05] bg-black/[0.02] dark:bg-white/[0.02] hover:border-black/[0.1] dark:hover:border-purple-500/20 hover:bg-black/[0.04] dark:hover:bg-purple-500/[0.04] transition-all duration-300`}>
                    <div className={`w-12 h-12 rounded-xl ${accent.bg} border ${accent.border} flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform`}>
                      <span className={`font-black text-sm ${accent.text}`}>{step.step}</span>
                    </div>
                    <div className="flex-1">
                      <h3 className="text-gray-900 dark:text-white font-semibold text-[15px] mb-1.5">{step.title}</h3>
                      <p className="text-gray-500 dark:text-[#8A8A95] text-[13px] leading-relaxed">{step.description}</p>
                    </div>
                    {i < svc.process.length - 1 && (
                      <div className="hidden lg:flex items-center self-center">
                        <ChevronDown className={`w-4 h-4 ${accent.text} opacity-40`} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>


        {/* ── PRICING CTA ── */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-white dark:bg-transparent" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none"
            style={{ background: `radial-gradient(ellipse at center, ${accent.glow.replace("0.3","0.08")}, transparent)` }} />

          <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10 text-center">
            <div className={`badge mb-5 mx-auto w-fit ${accent.badge}`}>Pricing</div>
            <h2 className="heading-xl text-gray-900 dark:text-white mb-5">
              Ready to get started?
            </h2>
            <p className="text-gray-500 dark:text-[#C4C4CC] text-base leading-relaxed mb-8 max-w-lg mx-auto">
              Every project is unique — we provide a detailed, transparent quote after a free discovery call.
              No hidden fees. No surprises.
            </p>

            {/* Value props */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              {[
                { title: "Fixed Price", desc: "We quote upfront so you know exactly what you're investing." },
                { title: "Free Consultation", desc: "30-minute call to scope your project before any commitment." },
                { title: "100% Ownership", desc: "All code, assets and IP transferred to you upon completion." },
              ].map((item) => (
                <div key={item.title} className={`p-5 rounded-2xl border ${accent.border} ${accent.bg} text-center`}>
                  <div className={`font-bold text-sm ${accent.text} mb-1`}>{item.title}</div>
                  <div className="text-gray-500 dark:text-[#8A8A95] text-xs leading-relaxed">{item.desc}</div>
                </div>
              ))}
            </div>

            <Link
              href="/#contact"
              className={`inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r ${accent.buttonGrad} text-white text-[15px] font-bold shadow-2xl hover:-translate-y-1 hover:shadow-3xl transition-all group`}
              style={{ boxShadow: `0 12px 40px ${accent.glow}` }}
            >
              Book Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gray-50 dark:bg-[rgba(21,19,26,0.55)] border-t border-black/[0.06] dark:border-[rgba(255,255,255,0.06)]" />

          <div className="max-w-2xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
            <div className="text-center mb-10">
              <div className="badge mb-4 mx-auto w-fit">FAQ</div>
              <h2 className="heading-lg text-gray-900 dark:text-white">Frequently Asked</h2>
            </div>

            <div className="space-y-3">
              {svc.faqs.map((faq, i) => (
                <details key={i} className="group rounded-2xl border border-black/[0.07] dark:border-white/[0.07] bg-black/[0.02] dark:bg-white/[0.02] overflow-hidden open:border-purple-500/30 open:bg-purple-500/[0.03] transition-all">
                  <summary className="flex items-center justify-between px-5 py-4 text-[14px] font-medium text-gray-900 dark:text-white cursor-pointer list-none hover:text-gray-700 dark:hover:text-[#c4b5fd] transition-colors gap-4">
                    {faq.question}
                    <ChevronDown className="w-4 h-4 text-gray-400 dark:text-[#8A8A95] group-open:rotate-180 transition-transform flex-shrink-0" />
                  </summary>
                  <div className="px-5 pb-5">
                    <div className="h-px bg-black/[0.06] dark:bg-white/[0.05] mb-4" />
                    <p className="text-gray-500 dark:text-[#C4C4CC] text-[13.5px] leading-relaxed">{faq.answer}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

      </div>

      {/* Sticky bottom CTA for mobile */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white/90 dark:bg-[rgba(11,11,15,0.95)] backdrop-blur-xl border-t border-black/[0.08] dark:border-[rgba(255,255,255,0.08)] sm:hidden z-50">
        <Link
          href="/#contact"
          className={`flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-gradient-to-r ${accent.buttonGrad} text-white text-[14px] font-bold shadow-lg`}
        >
          Book Free Consultation
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
