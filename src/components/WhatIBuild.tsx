"use client";

import { motion } from "framer-motion";

const domains = [
  {
    title: "Security Telemetry & Detection",
    description:
      "Architected enterprise SIEM and SOAR platforms processing 2B+ events daily. Built real-time correlation engines that reduced mean-time-to-detect (MTTD) by 60% across hybrid cloud environments.",
    metrics: "2B+ events/day  |  60% faster detection",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5">
        <path d="M3 12h4l3-9 4 18 3-9h4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Identity & Access Management",
    description:
      "Designed and deployed zero-trust IAM architectures for organizations with 50M+ users. Led enterprise-wide identity modernization programs including SSO, MFA, PAM, and identity governance aligned with NIST 800-63.",
    metrics: "50M+ users  |  Zero Trust  |  NIST 800-63",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5">
        <path d="M12 2L3 7v5c0 5 3.5 9.74 9 11 5.5-1.26 9-6 9-11V7l-9-5z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "AI-Powered Security Operations",
    description:
      "Built ML pipelines for automated threat classification, anomaly detection, and predictive risk scoring. Reduced false-positive alerts by 40% and automated 70% of Tier-1 SOC triage workflows.",
    metrics: "40% fewer false positives  |  70% automation",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5">
        <path d="M12 2a4 4 0 014 4v1a2 2 0 012 2v1a2 2 0 01-2 2H8a2 2 0 01-2-2V9a2 2 0 012-2V6a4 4 0 014-4z" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 18v-4h6v4M10 22h4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Cloud & Infrastructure Security",
    description:
      "Led cloud security architecture across AWS, Azure, and GCP for Fortune 500 enterprises. Implemented infrastructure-as-code security guardrails, container security, and achieved 99.97% uptime on critical security services.",
    metrics: "Multi-cloud  |  99.97% uptime  |  IaC security",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-5">
        <path d="M6 19a4.5 4.5 0 01-.7-8.95A7 7 0 0119 10.27 3.5 3.5 0 0118 17H6z" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export function WhatIBuild() {
  return (
    <section id="expertise" className="py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyber-blue">
            Expertise
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-[-0.03em]">
            Areas of extraordinary contribution
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4">
          {domains.map((domain, i) => (
            <motion.div
              key={domain.title}
              className="border border-white/8 rounded-sm p-8 bg-surface/50 hover:border-cyber-blue/30 transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-cyber-blue">{domain.icon}</div>
                <h3 className="text-lg font-semibold">{domain.title}</h3>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed">
                {domain.description}
              </p>
              <p className="mt-4 font-mono text-xs text-cyber-blue">
                {domain.metrics}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
