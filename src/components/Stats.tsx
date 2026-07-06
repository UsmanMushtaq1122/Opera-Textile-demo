"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: "50M+", label: "Meters Production Capacity", suffix: "annually" },
  { value: "500+", label: "Clients Served", suffix: "worldwide" },
  { value: "15+", label: "Years Experience", suffix: "in industry" },
  { value: "25+", label: "Countries Exported To", suffix: "globally" },
];

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="relative py-20 bg-navy overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(13,148,136,0.08),transparent_60%)]" />
      <div className="max-w-7xl mx-auto section-padding relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.15 * i, duration: 0.6 }}
              className="text-center"
            >
              <motion.span
                initial={{ scale: 0.5 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ delay: 0.2 + 0.15 * i, duration: 0.6, type: "spring" }}
                className="block text-4xl sm:text-5xl lg:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light mb-2"
              >
                {stat.value}
              </motion.span>
              <span className="block text-silver font-semibold text-sm sm:text-base">{stat.label}</span>
              <span className="block text-silver-dark text-xs mt-1">{stat.suffix}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
