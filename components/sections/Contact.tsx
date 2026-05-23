"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, Phone, MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  "Website Development", "Mobile App Development", "E-commerce Development", "AI Chatbots",
  "AI Integrations", "WhatsApp Automation", "Business Automation", "ERP / CRM Systems",
  "API Integrations", "Portfolio Website", "Catalogue Website", "Startup MVP", "Technology Consultation", "Other",
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[^@]+@[^@]+\.[^@]+$/)) e.email = "Valid email required";
    if (!form.service) e.service = "Please select a service";
    if (form.message.trim().length < 20) e.message = "Message must be at least 20 characters";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section ref={ref} id="contact" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gray-50 dark:bg-[rgba(21,19,26,0.60)] border-t border-black/[0.06] dark:border-[rgba(255,255,255,0.06)] transition-colors duration-300 backdrop-blur-sm" />
      <div className="absolute inset-0 bg-dot opacity-15" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-[radial-gradient(ellipse_at_center,rgba(124,92,255,0.06),transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-start">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="badge badge-purple mb-6 w-fit">Get In Touch</div>
            <h2 className="heading-xl text-gray-900 dark:text-white mb-5">
              Let&apos;s Build<br />
              <span className="text-gradient-purple">Something Great</span>
            </h2>
            <p className="text-gray-500 dark:text-zinc-400 text-base leading-relaxed mb-10 max-w-md">
              Tell us about your project. We&apos;ll get back to you within 24 hours with a tailored proposal and free consultation.
            </p>

            <div className="space-y-4">
              {[
                { icon: Mail, label: "Email Us", value: "theridhbafna@gmail.com", href: "mailto:theridhbafna@gmail.com", color: "text-blue-500 dark:text-blue-400 bg-blue-500/10 border-blue-500/20" },
                { icon: Phone, label: "Call / WhatsApp", value: "+91 97660 44980", href: "tel:+919766044980", color: "text-violet-600 dark:text-violet-400 bg-violet-500/10 border-violet-500/20" },
                { icon: MessageCircle, label: "WhatsApp Chat", value: "Start a conversation", href: "https://wa.me/919766044980", color: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
              ].map(({ icon: Icon, label, value, href, color }) => (
                <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 p-4 rounded-xl card card-hover group">
                  <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center border flex-shrink-0`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-gray-400 dark:text-zinc-400 text-xs mb-0.5">{label}</div>
                    <div className="text-gray-900 dark:text-white text-sm font-medium">{value}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-300 dark:text-zinc-600 ml-auto group-hover:text-gray-500 dark:group-hover:text-zinc-400 group-hover:translate-x-0.5 transition-all" />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.6 }}
          >
            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="card rounded-2xl p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 className="w-7 h-7 text-emerald-500 dark:text-emerald-400" />
                </div>
                <h3 className="text-gray-900 dark:text-white font-bold text-xl mb-3">Message Received!</h3>
                <p className="text-gray-500 dark:text-zinc-400 text-sm leading-relaxed mb-6">
                  We&apos;ll review your project details and get back to you within 24 hours with a custom proposal.
                </p>
                <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", service: "", message: "" }); }}
                  className="text-purple-500 dark:text-purple-400 text-sm hover:opacity-80 transition-opacity">
                  Send another message →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="card rounded-2xl p-7 space-y-4">
                <div className="mb-5">
                  <h3 className="text-gray-900 dark:text-white font-semibold text-base">Start a Project</h3>
                  <p className="text-gray-400 dark:text-zinc-500 text-xs mt-1">Free consultation · No commitment · Reply within 24h</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-zinc-400 mb-1.5 font-medium">Full Name</label>
                    <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Arjun Sharma"
                      className={`w-full px-3.5 py-2.5 bg-black/[0.03] dark:bg-white/[0.03] border rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-zinc-700 focus:outline-none focus:bg-black/[0.04] dark:focus:bg-white/[0.05] transition-all ${errors.name ? "border-red-400/50" : "border-black/[0.08] dark:border-white/[0.08] focus:border-purple-500/40"}`} />
                    {errors.name && <p className="text-red-500 text-[10px] mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-zinc-400 mb-1.5 font-medium">Email Address</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="hello@company.com"
                      className={`w-full px-3.5 py-2.5 bg-black/[0.03] dark:bg-white/[0.03] border rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-zinc-700 focus:outline-none focus:bg-black/[0.04] dark:focus:bg-white/[0.05] transition-all ${errors.email ? "border-red-400/50" : "border-black/[0.08] dark:border-white/[0.08] focus:border-purple-500/40"}`} />
                    {errors.email && <p className="text-red-500 text-[10px] mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-500 dark:text-zinc-400 mb-1.5 font-medium">Service Needed</label>
                  <select value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })}
                    className={`w-full px-3.5 py-2.5 bg-black/[0.03] dark:bg-white/[0.03] border rounded-xl text-sm text-gray-900 dark:text-white focus:outline-none focus:bg-black/[0.04] dark:focus:bg-white/[0.05] transition-all ${errors.service ? "border-red-400/50" : "border-black/[0.08] dark:border-white/[0.08] focus:border-purple-500/40"}`}>
                    <option value="" className="bg-white dark:bg-[#0e0e0e]">Select a service</option>
                    {services.map((s) => <option key={s} value={s} className="bg-white dark:bg-[#0e0e0e]">{s}</option>)}
                  </select>
                  {errors.service && <p className="text-red-500 text-[10px] mt-1">{errors.service}</p>}
                </div>

                <div>
                  <label className="block text-xs text-gray-500 dark:text-zinc-400 mb-1.5 font-medium">Tell Us About Your Project</label>
                  <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Describe your project, goals, timeline, and budget..."
                    className={`w-full px-3.5 py-2.5 bg-black/[0.03] dark:bg-white/[0.03] border rounded-xl text-sm text-gray-900 dark:text-white placeholder:text-gray-300 dark:placeholder:text-zinc-700 focus:outline-none focus:bg-black/[0.04] dark:focus:bg-white/[0.05] transition-all resize-none ${errors.message ? "border-red-400/50" : "border-black/[0.08] dark:border-white/[0.08] focus:border-purple-500/40"}`} />
                  {errors.message && <p className="text-red-500 text-[10px] mt-1">{errors.message}</p>}
                </div>

                <motion.button type="submit" disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#7C5CFF] to-[#5B3DF5] text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-lg shadow-[rgba(124,92,255,0.22)] hover:shadow-[rgba(124,92,255,0.40)] transition-all disabled:opacity-70"
                  whileHover={{ scale: loading ? 1 : 1.01, y: loading ? 0 : -1 }}
                  whileTap={{ scale: 0.98 }}>
                  {loading ? (
                    <><div className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />Sending...</>
                  ) : (
                    <>Send Message <ArrowRight className="w-4 h-4" /></>
                  )}
                </motion.button>

                <p className="text-gray-400 dark:text-zinc-600 text-[11px] text-center">
                  By submitting, you agree to our Privacy Policy. No spam, ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
