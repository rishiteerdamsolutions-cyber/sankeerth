"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Impact", href: "#impact" },
  { label: "Recognition", href: "#recognition" },
  { label: "Expertise", href: "#expertise" },
  { label: "Career", href: "#career" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-white/8"
          : "bg-transparent"
      }`}
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <a href="#" className="text-sm font-semibold tracking-tight text-foreground">
            S<span className="text-cyber-blue">.</span> Sundrugu
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-mono uppercase tracking-widest text-text-muted hover:text-cyber-blue transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="text-xs font-mono uppercase tracking-widest px-4 py-2 border border-cyber-blue/40 text-cyber-blue hover:bg-cyber-blue/10 rounded-sm transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </motion.nav>
  );
}
