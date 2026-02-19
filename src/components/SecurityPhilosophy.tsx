"use client";

import { motion } from "framer-motion";

const principles = [
  {
    title: "Security as Infrastructure",
    text: "Security is not an afterthought or a feature — it is the foundational layer upon which digital trust is built. Every system I architect begins with security at its core.",
  },
  {
    title: "Assume Breach, Design for Resilience",
    text: "Modern security must assume compromise. The question is not if, but when. Architecture must be designed for rapid detection, containment, and recovery.",
  },
  {
    title: "Identity Is the New Perimeter",
    text: "In a world without network boundaries, identity is the control plane. Zero trust is the only viable model for protecting distributed enterprises.",
  },
  {
    title: "AI as Force Multiplier",
    text: "Machine learning amplifies both defense and offense. Responsible AI governance, ethical deployment, and human oversight are non-negotiable in security operations.",
  },
  {
    title: "Scale Through Automation",
    text: "Automation handles volume; humans handle judgment. The SOC of the future will process millions of events autonomously, escalating only what matters to expert analysts.",
  },
];

export function SecurityPhilosophy() {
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
            Philosophy
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-[-0.03em]">
            Guiding principles
          </h2>
        </motion.div>

        <div className="mt-12 space-y-4">
          {principles.map((p, i) => (
            <motion.div
              key={p.title}
              className="border border-white/8 rounded-sm p-6 md:p-8 bg-surface/50"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <div className="flex items-start gap-5">
                <div className="mt-1 w-1 shrink-0 self-stretch rounded-full bg-gradient-to-b from-cyber-blue to-cyber-blue/20" />
                <div>
                  <h3 className="text-base font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-text-secondary leading-relaxed">
                    {p.text}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
