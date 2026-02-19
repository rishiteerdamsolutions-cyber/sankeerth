"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

/* ─── Data ─── */

const certifications = [
  "CISSP · ISC²",
  "CISM · ISACA",
  "AWS Security Specialty",
  "NIST CSF",
  "SOC 2 Type II",
  "ISO 27001",
  "Zero Trust Architecture",
  "HIPAA Compliance",
];

const pillars = [
  {
    title: "Sovereign by design",
    desc: "Enterprise security architectures built with zero-trust principles, developed and operated with full organizational control.",
    gradient: "from-[#E8853B] to-[#D4732A]",
  },
  {
    title: "State of the art defense",
    desc: "Industry-leading threat detection models built for modern enterprise environments, culture, and compliance context.",
    gradient: "from-[#B8C4F0] via-[#D4B8E0] to-[#E8A060]",
  },
  {
    title: "Human at the core",
    desc: "Forward-deployed security engineers work alongside enterprise teams to deliver production-ready security infrastructure.",
    gradient: "from-[#C8A0D8] to-[#E8853B]",
  },
];

const stats = [
  { value: "50M+", label: "Users Protected", sub: "Across enterprise IAM platforms" },
  { value: "2B+", label: "Events / Day", sub: "Processed through AI-driven SOC" },
  { value: "50+", label: "Engineers Led", sub: "Cross-functional security teams" },
  { value: "99.97%", label: "Uptime Achieved", sub: "On critical security infrastructure" },
  { value: "85%", label: "Incident Reduction", sub: "Through ML-powered automation" },
  { value: "16+", label: "Years of Experience", sub: "In enterprise cybersecurity" },
];

const expertise = [
  {
    title: "Security Telemetry & Detection",
    desc: "Enterprise SIEM and SOAR platforms processing 2B+ events daily. Real-time correlation engines reducing MTTD by 60% across hybrid cloud environments.",
    metric: "2B+ events/day · 60% faster detection",
  },
  {
    title: "Identity & Access Management",
    desc: "Zero-trust IAM architectures for organizations with 50M+ users. SSO, MFA, PAM, and identity governance aligned with NIST 800-63.",
    metric: "50M+ users · Zero Trust · NIST 800-63",
  },
  {
    title: "AI-Powered Security Operations",
    desc: "ML pipelines for automated threat classification, anomaly detection, and predictive risk scoring. Reduced false-positive alerts by 40%.",
    metric: "40% fewer false positives · 70% automation",
  },
  {
    title: "Cloud & Infrastructure Security",
    desc: "Cloud security architecture across AWS, Azure, and GCP for Fortune 500 enterprises. Infrastructure-as-code security guardrails.",
    metric: "Multi-cloud · 99.97% uptime · IaC security",
  },
];

const projects = [
  {
    tag: "Fortune 100 Financial Institution",
    title: "Enterprise Zero-Trust IAM Platform",
    desc: "Designed and deployed a zero-trust identity platform serving 50M+ users across 30 countries with SSO, adaptive MFA, and identity governance.",
  },
  {
    tag: "Global Technology Enterprise",
    title: "AI-Powered Threat Detection Engine",
    desc: "Architected an ML-driven threat detection system processing 2B+ security events daily with custom anomaly detection models.",
  },
  {
    tag: "Fortune 500 Enterprise",
    title: "Next-Generation SOC",
    desc: "Built a next-gen SOC integrating SIEM, SOAR, and EDR platforms with automated playbooks. Led 50+ analysts. Automated 70% of Tier-1 triage.",
  },
];

const career = [
  {
    period: "Present",
    role: "Vice President, Cybersecurity & AI",
    org: "Fortune 100 Enterprise — United States",
    highlights: [
      "Executive oversight of cybersecurity, identity, and AI security programs",
      "Manage $25M+ annual security budget and team of 50+ engineers",
      "Led enterprise-wide zero-trust transformation across 30 countries",
    ],
  },
  {
    period: "Previous",
    role: "Senior Director, Identity & Cloud Security",
    org: "Global Financial Services Firm — New York, NY",
    highlights: [
      "Architected IAM platform serving 50M+ customers across 30 markets",
      "Led SOC 2 Type II and ISO 27001 certification programs",
    ],
  },
  {
    period: "Earlier",
    role: "Director, Security Operations",
    org: "Fortune 500 Technology Company — San Francisco, CA",
    highlights: [
      "Built next-gen SOC processing 2B+ events/day with ML-powered triage",
      "Reduced MTTD by 60% through automated threat detection pipelines",
    ],
  },
];

const awards = [
  { title: "CISSP", org: "ISC²" },
  { title: "CISM", org: "ISACA" },
  { title: "AWS Security — Specialty", org: "Amazon Web Services" },
  { title: "Cybersecurity Excellence Award", org: "Industry Recognition" },
  { title: "Top 40 Under 40 in Cybersecurity", org: "Security Industry Association" },
  { title: "Outstanding Contribution to Identity Security", org: "Enterprise Security Forum" },
];

const publications = [
  { title: "AI-Driven Threat Detection: From Theory to Production", venue: "RSA Conference", type: "SPEAKING" },
  { title: "Zero Trust at Scale: Lessons from Enterprise Identity Architecture", venue: "Black Hat USA", type: "SPEAKING" },
  { title: "Applying ML to Real-Time Threat Intelligence Correlation", venue: "IEEE Security & Privacy", type: "RESEARCH" },
];

const deploymentOptions = [
  { title: "Enterprise Cloud", desc: "Fully managed, automatic scaling, fastest time-to-value", img: "/built-for-01.png" },
  { title: "Private Cloud (VPC)", desc: "Your security perimeter, our management", img: "/built-for-02.png" },
  { title: "On-Premises", desc: "Full control, air-gapped for regulated industries", img: "/built-for-03.png" },
];

/* ─── Page ─── */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="z-100 flex-1 relative flex flex-col bg-[#FAFAFA]">
      <div className="flex flex-col gap-24 md:gap-44 bg-[#FAFAFA] mx-auto w-full overflow-x-clip">

        {/* ── Navbar (Sarvam-style pill) ── */}
        <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-5xl">
          <div className="flex items-center justify-between rounded-full border border-[#f0f0f0] bg-white/80 backdrop-blur-xl px-6 py-3 shadow-[0_2px_20px_rgba(0,0,0,0.04)]">
            <a href="#" className="font-[family-name:var(--font-satoshi)] font-black text-xl tracking-tight text-[#1a1a1a]">
              sankeerth
            </a>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#666]">
              <a href="#about" className="hover:text-[#1a1a1a] transition-colors">About</a>
              <a href="#impact" className="hover:text-[#1a1a1a] transition-colors">Impact</a>
              <a href="#expertise" className="hover:text-[#1a1a1a] transition-colors">Expertise</a>
              <a href="#career" className="hover:text-[#1a1a1a] transition-colors">Career</a>
            </div>
            <a
              href="#contact"
              className="hidden md:inline-flex items-center rounded-full bg-[#1a1a1a] text-white px-5 py-2.5 text-sm font-medium hover:bg-[#333] transition-colors"
            >
              Get in Touch
            </a>
            <button className="md:hidden p-1" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M4 8h16M4 16h16" />}
              </svg>
            </button>
          </div>
          {menuOpen && (
            <div className="md:hidden mt-2 rounded-[24px] border border-[#f0f0f0] bg-white/95 backdrop-blur-xl p-5 shadow-lg">
              {["About", "Impact", "Expertise", "Career", "Contact"].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="block py-2.5 text-sm font-medium text-[#666] hover:text-[#1a1a1a]" onClick={() => setMenuOpen(false)}>
                  {item}
                </a>
              ))}
            </div>
          )}
        </nav>

        {/* ── Hero (Sarvam-style: motif + gradient + centered) ── */}
        <section className="relative flex flex-col pt-28 md:pt-40 min-h-screen overflow-visible">
          {/* Saffron-to-lavender gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#E8853B] via-[#F5C896] to-[#FAFAFA]" />
          {/* Lavender orb at bottom */}
          <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 w-[500px] h-[400px] rounded-full bg-[#B8C4F0]/50 blur-[100px]" />

          <div className="flex flex-1 justify-center items-center mx-auto pb-[12vh] w-[85%] md:w-9/12 max-w-5xl overflow-visible">
            <motion.div className="relative flex flex-col items-center" initial="hidden" animate="visible" variants={stagger}>
              <div className="z-10 relative flex flex-col items-center gap-5 md:gap-8">
                {/* Actual Sarvam-style motif */}
                <motion.img
                  variants={fadeUp}
                  custom={0}
                  src="/motif.svg"
                  alt=""
                  role="presentation"
                  className="w-auto h-10 object-cover invert-0"
                  style={{ filter: "brightness(0) invert(1) opacity(0.8)" }}
                />

                {/* Badge pill */}
                <motion.div
                  variants={fadeUp}
                  custom={1}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E8853B]/20 bg-white/50 backdrop-blur-sm px-6 py-2.5"
                >
                  <span className="text-sm font-medium text-[#E8853B]">
                    Cybersecurity & AI Executive
                  </span>
                </motion.div>

                {/* Hero heading */}
                <motion.h1
                  variants={fadeUp}
                  custom={2}
                  className="font-[family-name:var(--font-satoshi)] text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-black text-[#1a1a1a] leading-[0.95] tracking-[-0.03em] text-center max-w-4xl"
                >
                  Securing the
                  <br />
                  digital economy
                </motion.h1>

                {/* Subtitle */}
                <motion.p
                  variants={fadeUp}
                  custom={3}
                  className="text-lg md:text-xl text-[#555] max-w-2xl text-center leading-relaxed"
                >
                  Built on zero-trust principles. Powered by AI-driven detection.
                  <br />
                  Delivering enterprise-scale protection.
                </motion.p>

                {/* CTA */}
                <motion.a
                  variants={fadeUp}
                  custom={4}
                  href="#contact"
                  className="inline-flex items-center rounded-full bg-[#1a1a1a] text-white px-8 py-4 text-base font-semibold hover:bg-[#333] transition-all shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
                >
                  Connect with Sankeerth
                </motion.a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Certifications Marquee ── */}
        <section className="relative mx-auto w-[85%] md:w-9/12 max-w-5xl -mt-20">
          <p className="text-center text-xs font-mono uppercase tracking-[0.25em] text-[#999] mb-6">
            Certifications & Frameworks
          </p>
          <div className="overflow-hidden rounded-full border border-[#f0f0f0] bg-white py-4">
            <div className="animate-marquee flex gap-16 w-max">
              {[...certifications, ...certifications].map((cert, i) => (
                <span key={i} className="text-base font-medium text-[#ccc] whitespace-nowrap">
                  {cert}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Pillars (Sarvam: "Powering" section with gradient icon cards) ── */}
        <section id="about" className="relative mx-auto w-[85%] md:w-9/12 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.p variants={fadeUp} custom={0} className="text-xs font-mono uppercase tracking-[0.25em] text-[#999] text-center">
              For Enterprise | Government | Industry
            </motion.p>
            <motion.h2 variants={fadeUp} custom={1} className="mt-3 font-[family-name:var(--font-satoshi)] text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] tracking-tight text-center">
              Powering enterprise security
            </motion.h2>

            {/* Sarvam-style: white outer card containing gradient inner cards */}
            <div className="mt-16 bg-white p-4 md:p-6 rounded-[24px] md:rounded-[48px] border border-[#f0f0f0]">
              <div className="grid md:grid-cols-3 gap-4">
                {pillars.map((p, i) => (
                  <motion.div
                    key={p.title}
                    variants={fadeUp}
                    custom={i + 2}
                    className="relative rounded-[20px] md:rounded-[32px] overflow-hidden h-[280px] md:h-[380px] flex flex-col justify-end"
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${p.gradient}`} />
                    {/* Diamond glassmorphic overlay (mix-blend-overlay like Sarvam) */}
                    <div className="absolute inset-0 flex justify-center items-center mix-blend-overlay">
                      <div className="w-[60%] h-[60%] rotate-45 rounded-[20%] bg-white/20 backdrop-blur-sm border border-white/10" />
                    </div>
                    <div className="absolute inset-0 flex justify-center items-center mix-blend-overlay">
                      <div className="w-[40%] h-[40%] rotate-45 rounded-[20%] bg-white/15 backdrop-blur-sm border border-white/10" />
                    </div>
                    <div className="relative z-10 p-6 md:p-8">
                      <h3 className="font-[family-name:var(--font-satoshi)] text-xl md:text-2xl font-bold text-white mb-2">{p.title}</h3>
                      <p className="text-white/80 text-sm leading-relaxed">{p.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Full-Stack Platform Section (Sarvam-style: big heading + gradient feature cards) ── */}
        <section id="expertise" className="relative mx-auto w-[85%] md:w-9/12 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} custom={0} className="font-[family-name:var(--font-satoshi)] text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] tracking-tight text-center">
              Full-stack security
              <br />
              leadership
            </motion.h2>

            <div className="mt-16 space-y-6">
              {expertise.map((e, i) => (
                <motion.div
                  key={e.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white p-4 md:p-6 rounded-[24px] md:rounded-[40px] border border-[#f0f0f0] overflow-hidden"
                >
                  <div className="flex md:flex-row flex-col gap-4">
                    {/* Gradient visual card */}
                    <div className="relative rounded-[16px] md:rounded-[28px] w-full md:w-[40%] h-[180px] md:h-[220px] overflow-hidden shrink-0">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#E8853B] via-[#F0A060] to-[#B8C4F0]" />
                      <div className="absolute inset-0 flex justify-center items-center mix-blend-overlay">
                        <div className="w-[50%] h-[50%] rotate-45 rounded-[20%] bg-white/25 border border-white/15" />
                      </div>
                      <div className="absolute bottom-4 left-4">
                        <span className="text-xs font-mono text-white/70 bg-black/20 backdrop-blur-sm px-3 py-1 rounded-full">
                          {e.metric}
                        </span>
                      </div>
                    </div>
                    {/* Content */}
                    <div className="flex flex-col justify-center py-2 md:py-4">
                      <h3 className="font-[family-name:var(--font-satoshi)] text-xl md:text-2xl font-bold text-[#1a1a1a] mb-3">{e.title}</h3>
                      <p className="text-[#666] leading-relaxed">{e.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── Impact Numbers ── */}
        <section id="impact" className="relative mx-auto w-[85%] md:w-9/12 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} custom={0} className="font-[family-name:var(--font-satoshi)] text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] tracking-tight text-center">
              Measurable outcomes at scale
            </motion.h2>

            <div className="mt-16 bg-white p-4 md:p-6 rounded-[24px] md:rounded-[48px] border border-[#f0f0f0]">
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    variants={fadeUp}
                    custom={i + 1}
                    className="rounded-[16px] md:rounded-[24px] border border-[#f0f0f0] p-5 md:p-6 text-center hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300"
                  >
                    <div className="font-[family-name:var(--font-satoshi)] text-3xl md:text-4xl font-black text-[#E8853B]">{s.value}</div>
                    <div className="mt-2 font-semibold text-[#1a1a1a] text-sm">{s.label}</div>
                    <div className="mt-1 text-xs text-[#999]">{s.sub}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Deployment / How I Work (Sarvam "Built to run" style) ── */}
        <section className="relative mx-auto w-[85%] md:w-9/12 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} custom={0} className="font-[family-name:var(--font-satoshi)] text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] tracking-tight text-center">
              Enterprise-grade security.
              <br />
              Built in from day one.
            </motion.h2>

            <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
              {deploymentOptions.map((d, i) => (
                <motion.div
                  key={d.title}
                  variants={fadeUp}
                  custom={i + 1}
                  className="flex flex-row items-center gap-5 bg-white p-3 md:p-4 border border-[#f0f0f0] rounded-[26px] w-full overflow-hidden hover:border-[#E8853B]/30 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300"
                >
                  <div className="flex justify-center items-center w-[80px] h-[80px] overflow-hidden shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={d.img} alt={d.title} className="w-fit h-full object-contain" />
                  </div>
                  <div>
                    <h3 className="font-[family-name:var(--font-satoshi)] font-bold text-[#1a1a1a]">{d.title}</h3>
                    <p className="text-sm text-[#888] mt-1">{d.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── Projects (Sarvam "See it in action" style with lotus motif) ── */}
        <section className="relative mx-auto w-[85%] md:w-9/12 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} custom={0} className="font-[family-name:var(--font-satoshi)] text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] tracking-tight text-center">
              Projects of major significance
            </motion.h2>

            <div className="mt-16 space-y-6">
              {projects.map((p, i) => (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="bg-white p-6 md:p-8 rounded-[24px] md:rounded-[40px] border border-[#f0f0f0] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300"
                >
                  <span className="inline-block text-xs font-mono uppercase tracking-wider text-[#E8853B] bg-[#E8853B]/10 px-3 py-1 rounded-full mb-4">
                    {p.tag}
                  </span>
                  <h3 className="font-[family-name:var(--font-satoshi)] text-2xl font-bold text-[#1a1a1a] mb-3">{p.title}</h3>
                  <p className="text-[#666] leading-relaxed max-w-3xl">{p.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── Career Timeline ── */}
        <section id="career" className="relative mx-auto w-[85%] md:w-9/12 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} custom={0} className="font-[family-name:var(--font-satoshi)] text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] tracking-tight text-center mb-16">
              A trajectory of
              <br />
              increasing impact
            </motion.h2>

            <div className="bg-white p-4 md:p-8 rounded-[24px] md:rounded-[48px] border border-[#f0f0f0]">
              <div className="space-y-8">
                {career.map((c, i) => (
                  <motion.div
                    key={c.role}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    className="relative pl-8 border-l-2 border-[#E8853B]/20"
                  >
                    <div className="absolute left-[-9px] top-1 size-4 rounded-full bg-[#E8853B] border-4 border-white" />
                    <span className="text-xs font-mono uppercase tracking-wider text-[#E8853B]">{c.period}</span>
                    <h3 className="mt-1 font-[family-name:var(--font-satoshi)] text-lg md:text-xl font-bold text-[#1a1a1a]">{c.role}</h3>
                    <p className="text-sm text-[#999] mb-3">{c.org}</p>
                    <ul className="space-y-1.5">
                      {c.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2 text-sm text-[#666]">
                          <span className="mt-1.5 size-1.5 rounded-full bg-[#4CAF50] shrink-0" />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* ── Recognition (Sarvam "Security badges" style) ── */}
        <section className="relative mx-auto w-[85%] md:w-9/12 max-w-5xl">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} variants={stagger}>
            <motion.h2 variants={fadeUp} custom={0} className="font-[family-name:var(--font-satoshi)] text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] tracking-tight text-center">
              Recognition &
              <br />
              certifications
            </motion.h2>

            <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {awards.map((a, i) => (
                <motion.div
                  key={a.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                  className="bg-white p-5 md:p-6 rounded-[20px] md:rounded-[32px] border border-[#f0f0f0] text-center hover:border-[#E8853B]/30 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] transition-all duration-300"
                >
                  <h4 className="font-[family-name:var(--font-satoshi)] font-bold text-[#1a1a1a]">{a.title}</h4>
                  <p className="mt-1 text-xs text-[#999]">{a.org}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ── Publications (Sarvam "Research & Updates" style) ── */}
        <section className="relative flex flex-col items-center gap-14 md:gap-20 mx-auto w-[85%] md:w-9/12 max-w-5xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-[family-name:var(--font-satoshi)] text-4xl md:text-5xl lg:text-6xl font-black text-[#1a1a1a] tracking-tight text-center"
          >
            Speaking & publications
          </motion.h2>

          <div className="gap-6 md:gap-8 grid grid-cols-1 md:grid-cols-3 w-full">
            {publications.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group flex flex-col justify-between gap-4 bg-white p-3 border border-[#f0f0f0] hover:border-indigo-200 rounded-[32px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)]"
              >
                <div className="rounded-[20px] w-full aspect-video overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-[#E8853B] via-[#F0A060] to-[#B8C4F0] flex items-center justify-center">
                    <span className="text-xs font-mono text-white/60 uppercase tracking-wider">{p.type}</span>
                  </div>
                </div>
                <div className="px-3 pb-3">
                  <p className="text-xs font-mono text-[#E8853B] uppercase tracking-wider mb-1">{p.venue}</p>
                  <h4 className="font-[family-name:var(--font-satoshi)] font-bold text-[#1a1a1a] leading-snug text-sm">{p.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ── CTA (Sarvam: dark-to-blue gradient, massive rounded corners) ── */}
        <section id="contact" className="relative mx-auto mb-10 md:mb-0 w-[85%] md:w-9/12 max-w-5xl">
          <div className="bg-white rounded-[40px] md:rounded-[64px] border border-[#f0f0f0] p-3 md:p-4">
            <div
              className="relative flex flex-col justify-end items-center rounded-[28px] md:rounded-[52px] min-h-[450px] overflow-hidden"
              style={{ background: "linear-gradient(to bottom, #13121e 0%, #a5bbfc 116.55%)" }}
            >
              {/* Decorative motif */}
              <img
                src="/motif.svg"
                alt=""
                role="presentation"
                className="absolute top-8 left-1/2 -translate-x-1/2 w-auto h-8 opacity-20"
              />

              <div className="relative z-10 px-8 pb-16 pt-20 text-center">
                <h2 className="font-[family-name:var(--font-satoshi)] text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
                  Build the future of
                  <br />
                  enterprise security with Sankeerth.
                </h2>
                <motion.a
                  href="mailto:contact@example.com"
                  whileHover={{ scale: 1.02 }}
                  className="mt-8 inline-flex items-center rounded-full bg-white text-[#1a1a1a] px-8 py-4 text-base font-semibold hover:bg-white/90 transition-colors shadow-[0_8px_30px_rgba(0,0,0,0.15)]"
                >
                  Get in Touch
                </motion.a>
              </div>
            </div>
          </div>
        </section>

        {/* ── Footer ── */}
        <footer className="border-t border-[#f0f0f0] py-12 px-4 bg-white">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="font-[family-name:var(--font-satoshi)] font-black text-xl text-[#1a1a1a]">sankeerth</span>
              <p className="text-xs text-[#999] mt-1">Cybersecurity starts here</p>
            </div>
            <p className="text-sm text-[#999]">
              © {new Date().getFullYear()} Sankeerth Raj Sundrugu. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-[#666]">
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#1a1a1a] transition-colors">LinkedIn</a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#1a1a1a] transition-colors">GitHub</a>
              <a href="mailto:contact@example.com" className="hover:text-[#1a1a1a] transition-colors">Email</a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
