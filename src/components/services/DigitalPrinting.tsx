"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Printer, Palette, Layers, Sparkles, CheckCircle, Droplets, Zap } from "lucide-react";

const capabilities = [
  "High-resolution textile printing",
  "Custom pattern development",
  "Fashion fabric printing",
  "Home textile printing",
  "Bulk production runs",
  "Color consistency and precision",
];

const technologies = [
  { icon: Printer, label: "Reactive Digital Printing", desc: "For cotton fabrics with vibrant, long-lasting colors" },
  { icon: Droplets, label: "Disperse Digital Printing", desc: "For polyester fabrics with exceptional detail" },
  { icon: Palette, label: "Advanced Color Management", desc: "Precision color matching and quality control systems" },
];

const benefits = [
  { icon: Sparkles, text: "Vibrant colors" },
  { icon: Layers, text: "Sharp details" },
  { icon: CheckCircle, text: "Eco-friendly processes" },
  { icon: Zap, text: "Fast turnaround times" },
];

export default function DigitalPrinting() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="digital-printing" ref={ref} className="relative py-24 lg:py-32 bg-white dark:bg-navy/50 scroll-mt-24">
      <div className="max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
              Service 01
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-white mb-6">
              Digital Printing
            </h2>
            <p className="text-lg text-silver-dark mb-4">
              <span className="font-semibold text-navy dark:text-white">Cotton & Polyester</span>
            </p>
            <p className="text-silver-dark leading-relaxed mb-8">
              Opera Textile specializes in both Reactive and Disperse Digital Printing technologies,
              delivering high-resolution prints with exceptional color accuracy and consistency
              across all fabric types.
            </p>

            <div className="mb-8">
              <h3 className="text-sm font-semibold text-navy dark:text-white uppercase tracking-wider mb-4">
                Capabilities
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {capabilities.map((cap) => (
                  <div key={cap} className="flex items-center gap-2 text-sm text-silver-dark">
                    <div className="w-1.5 h-1.5 bg-teal rounded-full flex-shrink-0" />
                    {cap}
                  </div>
                ))}
              </div>
            </div>

            <h3 className="text-sm font-semibold text-navy dark:text-white uppercase tracking-wider mb-4">
              Key Technologies
            </h3>
            <div className="space-y-3 mb-8">
              {technologies.map((tech) => {
                const Icon = tech.icon;
                return (
                  <div key={tech.label} className="flex items-start gap-3 p-4 rounded-xl bg-cream dark:bg-navy-light/30">
                    <Icon className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="font-medium text-navy dark:text-white text-sm">{tech.label}</span>
                      <p className="text-xs text-silver-dark mt-0.5">{tech.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-6">
              {benefits.map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.text} className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-teal" />
                    <span className="text-sm font-medium text-navy dark:text-white">{b.text}</span>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl border border-silver-light/20 overflow-hidden bg-navy">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              >
                {isInView && <source src="/digital printing.mp4" type="video/mp4" />}
              </video>
              <div className="absolute bottom-8 left-8 right-8 p-6 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal/20 flex items-center justify-center">
                    <Printer className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">High-Resolution Printing</p>
                    <p className="text-xs text-silver">Up to 2400 DPI</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
