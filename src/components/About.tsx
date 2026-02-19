"use client";

import { motion } from "framer-motion";

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          className="border border-white/8 rounded-sm p-8 md:p-12 lg:p-16 bg-surface/50"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyber-blue">
            About
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-[-0.03em]">
            A career dedicated to securing the digital economy
          </h2>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12">
            <div className="space-y-6">
              <p className="text-lg text-text-secondary leading-relaxed">
                Sankeerth Raj Sundrugu is an executive technology leader with
                over 16 years of specialized experience in cybersecurity,
                identity & access management, and AI-driven security operations.
                He has built and led security programs that protect critical
                infrastructure across Fortune 500 enterprises, global financial
                institutions, and leading technology companies in the United States.
              </p>
              <p className="text-text-muted leading-relaxed">
                His work spans the full spectrum of enterprise security — from
                designing zero-trust architectures serving millions of users, to
                building AI-powered threat detection systems that process
                billions of events daily, to leading cross-functional security
                organizations of 50+ engineers and analysts. He is recognized as
                a subject-matter expert in identity security, cloud security
                architecture, and the application of machine learning to
                cybersecurity operations.
              </p>
              <p className="text-text-muted leading-relaxed">
                Sankeerth holds industry-recognized certifications including
                CISSP, CISM, and AWS Security Specialty, and has contributed to
                security frameworks aligned with NIST, SOC 2, and ISO 27001
                standards. He is an active contributor to the U.S. cybersecurity
                community through speaking engagements, published research, and
                advisory roles.
              </p>
            </div>

            <div className="space-y-4">
              <div className="border border-white/8 rounded-sm p-5 bg-surface">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                  Location
                </span>
                <p className="mt-1 text-sm text-foreground">United States</p>
              </div>
              <div className="border border-white/8 rounded-sm p-5 bg-surface">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                  Specialization
                </span>
                <p className="mt-1 text-sm text-foreground">
                  Cybersecurity, IAM, AI/ML Security
                </p>
              </div>
              <div className="border border-white/8 rounded-sm p-5 bg-surface">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                  Certifications
                </span>
                <p className="mt-1 text-sm text-foreground">
                  CISSP, CISM, AWS Security Specialty
                </p>
              </div>
              <div className="border border-white/8 rounded-sm p-5 bg-surface">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                  Frameworks
                </span>
                <p className="mt-1 text-sm text-foreground">
                  NIST CSF, SOC 2, ISO 27001, Zero Trust
                </p>
              </div>
              <div className="border border-white/8 rounded-sm p-5 bg-surface">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
                  Education
                </span>
                <p className="mt-1 text-sm text-foreground">
                  M.S. Computer Science
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
