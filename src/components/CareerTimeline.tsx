"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const milestones = [
  {
    year: "2022 — Present",
    role: "Vice President, Cybersecurity & AI",
    org: "Fortune 100 Enterprise — United States",
    highlights: [
      "Executive oversight of cybersecurity, identity, and AI security programs",
      "Manage $25M+ annual security budget and team of 50+ engineers",
      "Led enterprise-wide zero-trust transformation across 30 countries",
      "Built AI/ML security operations reducing incident response time by 85%",
    ],
  },
  {
    year: "2019 — 2022",
    role: "Senior Director, Identity & Cloud Security",
    org: "Global Financial Services Firm — New York, NY",
    highlights: [
      "Architected IAM platform serving 50M+ customers across 30 markets",
      "Led SOC 2 Type II and ISO 27001 certification programs",
      "Designed cloud security framework across AWS, Azure, and GCP",
    ],
  },
  {
    year: "2016 — 2019",
    role: "Director, Security Operations",
    org: "Fortune 500 Technology Company — San Francisco, CA",
    highlights: [
      "Built next-gen SOC processing 2B+ events/day with ML-powered triage",
      "Reduced MTTD by 60% through automated threat detection pipelines",
      "Managed 30+ person security operations team across 3 time zones",
    ],
  },
  {
    year: "2012 — 2016",
    role: "Principal Security Architect",
    org: "Enterprise Technology — United States",
    highlights: [
      "Designed enterprise SIEM and SOAR architectures",
      "Led incident response for critical security events",
      "Achieved 99.97% uptime on critical security infrastructure",
    ],
  },
  {
    year: "2009 — 2012",
    role: "Senior Security Engineer",
    org: "Global Consulting Firm — United States",
    highlights: [
      "Built security monitoring and compliance platforms for Fortune 500 clients",
      "Conducted penetration testing and security assessments",
      "Earned CISSP and CISM certifications",
    ],
  },
];

export function CareerTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const lineScale = useTransform(scrollYProgress, [0, 0.6], [0, 1]);

  return (
    <section id="career" className="py-24" ref={containerRef}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyber-blue">
            Career
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-[-0.03em]">
            A trajectory of increasing impact
          </h2>
        </motion.div>

        <div className="mt-12 relative">
          <div className="absolute left-[15px] md:left-[15px] top-0 bottom-0 w-[2px] bg-white/8 overflow-hidden">
            <motion.div
              className="w-full bg-gradient-to-b from-cyber-blue to-cyber-blue/30 origin-top"
              style={{ scaleY: lineScale, height: "100%" }}
            />
          </div>

          <div className="space-y-8">
            {milestones.map((milestone, i) => (
              <motion.div
                key={milestone.year}
                className="relative pl-12 md:pl-14"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div className="absolute left-0 top-1 size-8 rounded-full border-2 border-cyber-blue bg-background flex items-center justify-center">
                  <div className="size-2.5 rounded-full bg-cyber-blue" />
                </div>

                <div className="border border-white/8 rounded-sm p-6 md:p-8 bg-surface/50">
                  <span className="font-mono text-xs text-cyber-blue">
                    {milestone.year}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold">{milestone.role}</h3>
                  <p className="mt-1 text-sm text-text-muted">{milestone.org}</p>
                  <ul className="mt-4 space-y-2">
                    {milestone.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-start gap-2 text-sm text-text-secondary"
                      >
                        <span className="mt-2 size-1 rounded-full bg-white/30 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
