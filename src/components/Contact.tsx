"use client";

import { motion } from "framer-motion";

const links = [
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/sankeerth",
    description: "Professional profile & network",
  },
  {
    label: "Email",
    href: "mailto:hello@sankeerth.com",
    description: "Direct communication",
  },
  {
    label: "GitHub",
    href: "https://github.com/sankeerth",
    description: "Open source contributions",
  },
];

export function Contact() {
  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          className="border border-white/8 rounded-sm p-8 md:p-12 lg:p-16 bg-surface/50 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyber-blue">
            Contact
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-[-0.03em]">
            Let&apos;s connect
          </h2>
          <p className="mt-4 text-text-secondary max-w-lg mx-auto">
            Open to executive advisory, speaking engagements, and strategic
            cybersecurity partnerships. Based in the United States.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {links.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-between sm:justify-center gap-6 sm:gap-3 py-4 px-6 rounded-sm border border-white/10 hover:border-cyber-blue/50 hover:bg-white/5 transition-all group"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="text-left sm:text-center">
                  <span className="text-sm font-medium text-foreground">
                    {link.label}
                  </span>
                  <span className="block text-xs text-text-muted sm:hidden">
                    {link.description}
                  </span>
                </div>
                <span className="text-cyber-blue group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
