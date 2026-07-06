"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shirt, Footprints, Home, Globe, Store, Wrench } from "lucide-react";

const industries = [
  { icon: Shirt, label: "Fashion & Apparel", desc: "Premium fabrics for leading fashion brands and designers" },
  { icon: Footprints, label: "Sportswear", desc: "Performance textiles for athletic and activewear" },
  { icon: Home, label: "Home Textiles", desc: "Quality fabrics for home furnishing and decor" },
  { icon: Globe, label: "Textile Exporters", desc: "Export-grade textiles meeting international standards" },
  { icon: Store, label: "Retail Brands", desc: "Custom solutions for retail and wholesale chains" },
  { icon: Wrench, label: "Industrial Textiles", desc: "Technical fabrics for industrial applications" },
];

export default function Industries() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32 bg-white dark:bg-navy/50 scroll-mt-24">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Our Markets
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-white mb-6">
            Industries{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              We Serve
            </span>
          </h2>
          <p className="text-silver-dark text-lg leading-relaxed">
            Our versatile textile solutions cater to a diverse range of industries, from fashion
            to industrial applications.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, i) => {
            const Icon = ind.icon;
            return (
              <motion.div
                key={ind.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.6 }}
                className="group p-8 rounded-2xl bg-cream dark:bg-navy border border-silver-light/20 hover:border-teal/30 transition-all hover:shadow-xl"
              >
                <div className="w-14 h-14 rounded-2xl bg-teal/10 dark:bg-teal/20 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-teal" />
                </div>
                <h3 className="text-xl font-bold text-navy dark:text-white mb-2">{ind.label}</h3>
                <p className="text-silver-dark text-sm leading-relaxed">{ind.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
