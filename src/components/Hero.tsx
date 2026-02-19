"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-16">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 size-[500px] rounded-full bg-cyber-blue/5 blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 size-[400px] rounded-full bg-cyber-blue/3 blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="size-2 rounded-full bg-cyber-blue animate-pulse" />
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-cyber-blue">
                Based in the United States
              </span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-6xl lg:text-7xl font-black tracking-[-0.03em] text-foreground leading-[0.95]"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: "spring",
                stiffness: 60,
                damping: 16,
                delay: 0.1,
              }}
            >
              Sankeerth Raj
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyber-blue to-cyber-glow">
                Sundrugu
              </span>
            </motion.h1>

            <motion.p
              className="mt-6 text-xl md:text-2xl font-medium text-text-secondary max-w-xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.5 }}
            >
              Cybersecurity & AI Executive
            </motion.p>

            <motion.p
              className="mt-4 text-lg text-text-muted max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.5 }}
            >
              Architecting security infrastructure that protects Fortune 500
              enterprises and millions of users. 16+ years leading at the
              intersection of cybersecurity, identity, and artificial
              intelligence.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.5 }}
            >
              {["CISSP", "CISM", "AWS Security", "AI/ML"].map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 text-xs font-mono uppercase tracking-wider border border-white/10 text-text-muted rounded-sm"
                >
                  {tag}
                </span>
              ))}
            </motion.div>
          </div>

          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="relative">
              <div className="size-72 rounded-sm border-2 border-white/10 overflow-hidden bg-surface">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/profile.jpg"
                  alt="Sankeerth Raj Sundrugu"
                  className="size-full object-cover"
                  onError={(e) => {
                    const el = e.target as HTMLImageElement;
                    el.style.display = "none";
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20">
                  <span className="text-5xl mb-2">S</span>
                  <span className="text-xs font-mono">profile.jpg</span>
                </div>
              </div>
              <div className="absolute -bottom-3 -right-3 px-4 py-2 bg-surface border border-white/10 rounded-sm">
                <span className="font-mono text-xs text-cyber-blue">16+ yrs</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
