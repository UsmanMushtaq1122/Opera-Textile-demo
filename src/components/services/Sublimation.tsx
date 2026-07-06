"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Maximize, Shirt, Palette, Wind, Shield } from "lucide-react";

const features = [
  { icon: Zap, label: "High-Speed Production", desc: "Rapid turnaround without compromising quality" },
  { icon: Maximize, label: "Large-Format Printing", desc: "Capability to handle bulk and oversized orders" },
  { icon: Shirt, label: "Sportswear Printing", desc: "Specialized in performance and athletic apparel" },
  { icon: Palette, label: "Fashion Textile Printing", desc: "Trend-driven designs with precision execution" },
  { icon: Wind, label: "Polyester Specialization", desc: "Optimized processes for synthetic fabrics" },
  { icon: Shield, label: "Premium Color Transfer", desc: "Advanced technology for superior color reproduction" },
];

const benefits = [
  { label: "Long-lasting colors", desc: "Colors remain vibrant wash after wash" },
  { label: "Wash-resistant prints", desc: "Prints that withstand industrial and home laundering" },
  { label: "HD image quality", desc: "Crisp, detailed prints at high resolutions" },
  { label: "Excellent penetration", desc: "Deep fiber penetration for lasting results" },
];

export default function Sublimation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sublimation" ref={ref} className="relative py-24 lg:py-32 bg-navy overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(13,148,136,0.06),transparent_50%)]" />

      <div className="max-w-7xl mx-auto section-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Service 02
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Sublimation{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Printing
            </span>
          </h2>
          <p className="text-silver text-lg leading-relaxed">
            We operate some of the most advanced sublimation printing facilities in the country,
            delivering premium quality prints with exceptional color vibrancy and durability.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl border border-white/10 overflow-hidden bg-navy">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              >
                {isInView && <source src="/WhatsApp Video 2026-07-06 at 12.30.06 PM.mp4" type="video/mp4" />}
              </video>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="space-y-4"
          >
            {features.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-lg bg-teal/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Icon className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white text-sm">{feat.label}</h4>
                    <p className="text-xs text-silver mt-0.5">{feat.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {benefits.map((benefit) => (
            <div
              key={benefit.label}
              className="p-6 rounded-xl bg-white/5 border border-white/10 text-center hover:bg-white/10 transition-colors"
            >
              <div className="w-3 h-3 bg-teal rounded-full mx-auto mb-3" />
              <h4 className="font-semibold text-white text-sm mb-1">{benefit.label}</h4>
              <p className="text-xs text-silver">{benefit.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
