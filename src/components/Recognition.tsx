"use client";

import { motion } from "framer-motion";

const awards = [
  {
    title: "Certified Information Systems Security Professional (CISSP)",
    org: "ISC²",
    year: "Active",
    type: "Certification",
  },
  {
    title: "Certified Information Security Manager (CISM)",
    org: "ISACA",
    year: "Active",
    type: "Certification",
  },
  {
    title: "AWS Certified Security — Specialty",
    org: "Amazon Web Services",
    year: "Active",
    type: "Certification",
  },
  {
    title: "Cybersecurity Excellence Award",
    org: "Industry Recognition",
    year: "2023",
    type: "Award",
  },
  {
    title: "Outstanding Contribution to Identity Security",
    org: "Enterprise Security Forum",
    year: "2022",
    type: "Award",
  },
  {
    title: "Top 40 Under 40 in Cybersecurity",
    org: "Security Industry Association",
    year: "2021",
    type: "Honor",
  },
];

const memberships = [
  "ISC² — International Information System Security Certification Consortium",
  "ISACA — Information Systems Audit and Control Association",
  "Cloud Security Alliance (CSA)",
  "OWASP Foundation",
  "IEEE Computer Society",
];

export function Recognition() {
  return (
    <section id="recognition" className="py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyber-blue">
            Recognition
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-[-0.03em]">
            Awards, certifications & industry recognition
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-4">
          {awards.map((award, i) => (
            <motion.div
              key={award.title}
              className="border border-white/8 rounded-sm p-6 bg-surface/50 hover:border-white/16 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="inline-block px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border border-cyber-blue/30 text-cyber-blue rounded-sm mb-2">
                    {award.type}
                  </span>
                  <h3 className="text-base font-medium text-foreground">
                    {award.title}
                  </h3>
                  <p className="mt-1 text-sm text-text-muted">{award.org}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-text-muted">
                  {award.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="mt-8 border border-white/8 rounded-sm p-8 bg-surface/50"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h3 className="text-base font-semibold mb-4">
            Professional Memberships
          </h3>
          <div className="flex flex-col gap-3">
            {memberships.map((m) => (
              <div key={m} className="flex items-center gap-3">
                <div className="size-1.5 rounded-full bg-cyber-blue shrink-0" />
                <span className="text-sm text-text-secondary">{m}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
