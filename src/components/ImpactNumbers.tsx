"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useRef, useEffect } from "react";

const metrics = [
  { value: 50, suffix: "M+", label: "Users Protected", description: "Across enterprise IAM platforms" },
  { value: 2, suffix: "B+", label: "Security Events / Day", description: "Processed through AI-driven SOC" },
  { value: 50, suffix: "+", label: "Engineers Led", description: "Cross-functional security teams" },
  { value: 99.97, suffix: "%", label: "Uptime Achieved", description: "On critical security infrastructure" },
  { value: 40, suffix: "%", label: "Incident Reduction", description: "Through ML-powered automation" },
  { value: 16, suffix: "+", label: "Years of Experience", description: "In enterprise cybersecurity" },
];

function AnimatedCounter({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) =>
    value % 1 !== 0 ? v.toFixed(2) : Math.floor(v).toString()
  );

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, {
        duration: 2,
        ease: "easeOut",
      });
      return () => controls.stop();
    }
  }, [inView, count, value]);

  return (
    <span className="text-4xl md:text-5xl font-black tracking-[-0.03em] text-foreground">
      <motion.span>{rounded}</motion.span>
      <span className="text-cyber-blue">{suffix}</span>
    </span>
  );
}

export function ImpactNumbers() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="impact" className="py-24" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyber-blue">
            Impact
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-[-0.03em]">
            Measurable outcomes at scale
          </h2>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              className="border border-white/8 rounded-sm p-8 bg-surface/50 hover:border-white/16 transition-colors"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
            >
              <AnimatedCounter
                value={metric.value}
                suffix={metric.suffix}
                inView={inView}
              />
              <p className="mt-3 text-sm font-medium text-foreground">
                {metric.label}
              </p>
              <p className="mt-1 text-xs text-text-muted">{metric.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
