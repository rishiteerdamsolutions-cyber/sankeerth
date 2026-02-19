"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "Enterprise Zero-Trust IAM Platform",
    tag: "Identity",
    org: "Fortune 100 Financial Institution",
    description:
      "Led the design and deployment of a zero-trust identity platform serving 50M+ users across 30 countries. Migrated legacy identity systems to a modern, cloud-native architecture with SSO, adaptive MFA, and continuous authentication. Reduced identity-related security incidents by 78%.",
    outcomes: ["50M+ users", "30 countries", "78% incident reduction"],
  },
  {
    title: "AI-Powered Threat Detection Engine",
    tag: "AI / ML",
    org: "Global Technology Enterprise",
    description:
      "Architected an ML-driven threat detection system processing 2B+ security events daily. Built custom anomaly detection models for network traffic, user behavior analytics (UBA), and insider threat identification. Achieved 40% reduction in false positives and 60% faster MTTD.",
    outcomes: ["2B+ events/day", "40% fewer false positives", "60% faster MTTD"],
  },
  {
    title: "Next-Generation Security Operations Center",
    tag: "SecOps",
    org: "Fortune 500 Enterprise",
    description:
      "Designed and built a next-gen SOC from the ground up, integrating SIEM, SOAR, and EDR platforms with automated playbooks. Led a team of 50+ analysts and engineers. Automated 70% of Tier-1 triage and reduced mean-time-to-respond (MTTR) from 4 hours to 22 minutes.",
    outcomes: ["50+ team", "70% automation", "MTTR: 4hrs → 22min"],
  },
  {
    title: "Multi-Cloud Security Architecture",
    tag: "Cloud",
    org: "Leading U.S. Healthcare Organization",
    description:
      "Architected a unified security framework across AWS, Azure, and GCP for a HIPAA-regulated healthcare environment. Implemented infrastructure-as-code security guardrails, container security, and achieved SOC 2 Type II and HITRUST certification.",
    outcomes: ["Multi-cloud", "SOC 2 Type II", "HITRUST certified"],
  },
];

export function FeaturedProjects() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyber-blue">
            Signature Initiatives
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-[-0.03em]">
            Projects of major significance
          </h2>
        </motion.div>

        <div className="mt-12 space-y-4">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="border border-white/8 rounded-sm p-8 md:p-10 bg-surface/50 hover:border-white/16 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                <div>
                  <span className="inline-block px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border border-cyber-blue/30 text-cyber-blue rounded-sm mb-2">
                    {project.tag}
                  </span>
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <p className="text-sm text-text-muted mt-1">{project.org}</p>
                </div>
              </div>
              <p className="text-sm text-text-secondary leading-relaxed max-w-3xl">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.outcomes.map((outcome) => (
                  <span
                    key={outcome}
                    className="px-3 py-1 text-xs font-mono border border-white/10 text-text-muted rounded-sm"
                  >
                    {outcome}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
