"use client";

import { motion } from "framer-motion";
import { ArrowRight, Zap, Shield, Target, Users, Sparkles, TrendingUp, Award, Globe, Code2 } from "lucide-react";

const team = [
  { name: "Ravi Navkar", role: "Founder & CEO", skills: ["Vision", "Strategy", "Business Dev"], color: "from-blue-500 to-indigo-600" },
  { name: "Priya Shah", role: "Lead Designer", skills: ["UI/UX", "Figma", "Brand Design"], color: "from-pink-500 to-rose-600" },
  { name: "Arjun Mehta", role: "Full Stack Engineer", skills: ["Next.js", "Node.js", "AWS"], color: "from-emerald-500 to-teal-600" },
  { name: "Neha Patel", role: "AI Engineer", skills: ["Python", "LangChain", "OpenAI"], color: "from-violet-500 to-purple-600" },
];

const timeline = [
  { year: "2019", title: "Navkar.it Founded", desc: "Started as a freelance web development studio in Surat." },
  { year: "2020", title: "First 50 Clients", desc: "Grew to a team of 5 and delivered 50+ websites in year one." },
  { year: "2021", title: "Mobile & AI Division", desc: "Expanded into mobile app development and AI integration services." },
  { year: "2022", title: "SaaS Expertise", desc: "Built first enterprise SaaS product, serving 10,000+ end users." },
  { year: "2023", title: "200+ Projects", desc: "Hit the 200 project milestone with clients across 12 countries." },
  { year: "2024", title: "AI-First Agency", desc: "Rebranded as an AI-first agency, leading with LLM-powered products." },
];

const values = [
  { icon: Zap, title: "Move Fast", desc: "We ship quickly without sacrificing quality. Speed is a feature.", color: "text-amber-400 bg-amber-500/10" },
  { icon: Shield, title: "Build Right", desc: "Secure, tested, and maintainable code is non-negotiable.", color: "text-blue-400 bg-blue-500/10" },
  { icon: Target, title: "Client First", desc: "Your success is our success. We measure ourselves by your results.", color: "text-emerald-400 bg-emerald-500/10" },
  { icon: Sparkles, title: "Innovate Always", desc: "We stay ahead of the curve so you don't have to.", color: "text-violet-400 bg-violet-500/10" },
  { icon: Users, title: "Team Player", desc: "We integrate with your team seamlessly as a trusted partner.", color: "text-pink-400 bg-pink-500/10" },
  { icon: TrendingUp, title: "Think Long-Term", desc: "We architect for scale from day one, not as an afterthought.", color: "text-cyan-400 bg-cyan-500/10" },
];

const container = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.07),transparent_60%)]" />
        <div className="absolute inset-0 bg-dot opacity-20" />
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <div className="badge badge-purple mb-6 w-fit">About Us</div>
            <h1 className="heading-display text-white mb-6">
              Built by Builders,<br />
              <span className="text-gradient-purple">For Builders</span>
            </h1>
            <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl">
              Navkar.it is a premium IT agency that believes every business deserves world-class technology.
              We combine engineering excellence with design craft to build products that stand out.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="heading-xl text-white mb-6">Our Story</h2>
              <div className="space-y-4 text-zinc-400 text-base leading-relaxed">
                <p>
                  Navkar.it began in 2019 as a small freelance studio in Surat, Gujarat. Our founder, Ravi Navkar,
                  had a simple vision: <span className="text-white font-medium">bring enterprise-grade technology to every business, regardless of size.</span>
                </p>
                <p>
                  Within two years, we grew from a solo operation to a full-service team, delivering websites, mobile apps,
                  and AI systems for clients across India and beyond.
                </p>
                <p>
                  Today, Navkar.it is recognized as one of the most innovative IT agencies in the region — known for our
                  speed, quality, and genuine partnership approach. We don&apos;t just build products; we build relationships.
                </p>
              </div>
              <div className="mt-8 grid grid-cols-3 gap-4">
                {[
                  { value: "500+", label: "Projects" },
                  { value: "200+", label: "Clients" },
                  { value: "5yr+", label: "Experience" },
                ].map((s) => (
                  <div key={s.label} className="card rounded-xl p-4 text-center">
                    <div className="text-2xl font-black text-gradient-blue">{s.value}</div>
                    <div className="text-zinc-500 text-xs mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Timeline */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              <h3 className="text-white font-semibold text-base mb-6">Our Journey</h3>
              <div className="space-y-4 relative">
                <div className="absolute left-[19px] top-5 bottom-5 w-px bg-gradient-to-b from-blue-500/40 via-violet-500/40 to-transparent" />
                {timeline.map((event, i) => (
                  <motion.div
                    key={event.year}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="flex gap-4 pl-1"
                  >
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500/20 to-indigo-500/20 border border-blue-500/20 flex items-center justify-center flex-shrink-0 text-[10px] font-bold text-blue-400">
                      {event.year.slice(-2)}
                    </div>
                    <div className="pt-1.5">
                      <div className="text-white font-semibold text-sm">{event.title}</div>
                      <div className="text-zinc-500 text-xs mt-0.5 leading-relaxed">{event.desc}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 border-t border-white/[0.06] bg-[#0a0a0a]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="badge mb-5 mx-auto w-fit">What Drives Us</div>
            <h2 className="heading-xl text-white">Our Core Values</h2>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {values.map((v) => (
              <motion.div key={v.title} variants={item} className="card card-hover rounded-2xl p-6">
                <div className={`w-10 h-10 rounded-xl ${v.color} flex items-center justify-center mb-4`}>
                  <v.icon className="w-5 h-5" />
                </div>
                <h3 className="text-white font-semibold text-[14px] mb-2">{v.title}</h3>
                <p className="text-zinc-500 text-[12px] leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <div className="badge mb-5 mx-auto w-fit">The Team</div>
            <h2 className="heading-xl text-white mb-4">Meet the People<br /><span className="text-gradient-blue">Behind the Magic</span></h2>
          </motion.div>
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {team.map((member) => (
              <motion.div key={member.name} variants={item} className="card card-hover rounded-2xl p-6 text-center group">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-white font-black text-xl">{member.name.split(" ").map((n) => n[0]).join("")}</span>
                </div>
                <h3 className="text-white font-semibold text-[14px] mb-1">{member.name}</h3>
                <p className="text-zinc-400 text-xs mb-3">{member.role}</p>
                <div className="flex flex-wrap gap-1.5 justify-center">
                  {member.skills.map((skill) => (
                    <span key={skill} className="text-[10px] px-2 py-0.5 rounded-md bg-white/[0.05] text-zinc-500 border border-white/[0.07]">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-zinc-600 text-sm mt-8"
          >
            + 12 more designers, engineers, and specialists
          </motion.p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/[0.06] bg-[#0a0a0a]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-xl text-white mb-5">Ready to Build Together?</h2>
            <p className="text-zinc-400 text-base mb-8 leading-relaxed">
              Let&apos;s create something extraordinary. Start with a free 30-minute discovery call.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold shadow-xl shadow-blue-500/20 hover:shadow-blue-500/35 hover:-translate-y-1 transition-all group"
            >
              Book Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
