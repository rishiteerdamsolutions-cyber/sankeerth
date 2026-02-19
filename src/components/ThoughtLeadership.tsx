"use client";

import { motion } from "framer-motion";

const speaking = [
  {
    event: "RSA Conference",
    topic: "AI-Driven Threat Detection: From Theory to Production",
    location: "San Francisco, CA",
    year: "2024",
  },
  {
    event: "Black Hat USA",
    topic: "Zero Trust at Scale: Lessons from Enterprise Identity Architecture",
    location: "Las Vegas, NV",
    year: "2023",
  },
  {
    event: "Gartner Security & Risk Summit",
    topic: "Building the Next-Generation SOC with Machine Learning",
    location: "National Harbor, MD",
    year: "2023",
  },
  {
    event: "ISACA North America Conference",
    topic: "Governance in the Age of AI Security",
    location: "Washington, D.C.",
    year: "2022",
  },
];

const publications = [
  {
    title: "Applying Machine Learning to Real-Time Threat Intelligence Correlation",
    publisher: "IEEE Security & Privacy",
    year: "2024",
    type: "Journal",
  },
  {
    title: "Zero Trust Identity Architecture: A Framework for Enterprise Adoption",
    publisher: "ISACA Journal",
    year: "2023",
    type: "Journal",
  },
  {
    title: "The Future of SOC Automation: An AI-First Approach",
    publisher: "Dark Reading",
    year: "2023",
    type: "Industry",
  },
  {
    title: "Securing Cloud-Native Applications with Identity-Centric Design",
    publisher: "CSO Online",
    year: "2022",
    type: "Industry",
  },
];

const advisory = [
  "Technical Reviewer — NIST Cybersecurity Framework Updates",
  "Advisory Board — University Cybersecurity Research Program",
  "Judge — Annual Cybersecurity Innovation Awards",
  "Mentor — SANS Institute Cybersecurity Leadership Program",
  "Peer Reviewer — IEEE Transactions on Information Forensics",
];

export function ThoughtLeadership() {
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
            Thought Leadership
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-[-0.03em]">
            Speaking, publications & advisory
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-cyber-blue" />
              Conference Speaking
            </h3>
            <div className="space-y-4">
              {speaking.map((talk, i) => (
                <motion.div
                  key={talk.topic}
                  className="border border-white/8 rounded-sm p-5 bg-surface/50 hover:border-white/16 transition-colors"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {talk.topic}
                      </p>
                      <p className="mt-1 text-xs text-text-muted">
                        {talk.event} — {talk.location}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-cyber-blue">
                      {talk.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-cyber-blue" />
              Publications & Research
            </h3>
            <div className="space-y-4">
              {publications.map((pub, i) => (
                <motion.div
                  key={pub.title}
                  className="border border-white/8 rounded-sm p-5 bg-surface/50 hover:border-white/16 transition-colors"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider border border-cyber-blue/30 text-cyber-blue rounded-sm mb-2">
                        {pub.type}
                      </span>
                      <p className="text-sm font-medium text-foreground">
                        {pub.title}
                      </p>
                      <p className="mt-1 text-xs text-text-muted">
                        {pub.publisher}
                      </p>
                    </div>
                    <span className="shrink-0 font-mono text-xs text-text-muted">
                      {pub.year}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          className="mt-8 border border-white/8 rounded-sm p-8 bg-surface/50"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h3 className="text-base font-semibold mb-4 flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-cyber-blue" />
            Advisory & Peer Review
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {advisory.map((item) => (
              <div
                key={item}
                className="flex items-start gap-3 text-sm text-text-secondary"
              >
                <span className="mt-1.5 size-1 rounded-full bg-white/20 shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
