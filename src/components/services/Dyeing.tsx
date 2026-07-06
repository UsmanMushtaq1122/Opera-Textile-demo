"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Droplets, Palette, Beaker, Shield, CheckCircle, Factory } from "lucide-react";

const cottonServices = [
  { icon: Droplets, label: "Reactive Dyeing", desc: "Premium reactive dyeing for vibrant, lasting colors on cotton" },
  { icon: Palette, label: "Color Matching", desc: "Precision color matching with spectrophotometer technology" },
  { icon: Factory, label: "Bulk Production", desc: "Large-scale dyeing capabilities for commercial orders" },
  { icon: Beaker, label: "Quality Testing", desc: "Comprehensive testing for color fastness and uniformity" },
];

const polyesterServices = [
  { icon: Palette, label: "Disperse Dyeing", desc: "Specialized disperse dyeing for synthetic fibers with excellent fastness" },
  { icon: Beaker, label: "High Temperature Dyeing", desc: "HT dyeing for deep, uniform colors on polyester fabrics" },
  { icon: Shield, label: "Reduction Clearing", desc: "Post-dyeing treatment for superior wash fastness and brightness" },
  { icon: CheckCircle, label: "Quality Assurance", desc: "Rigorous testing for color consistency and fabric integrity" },
];

const benefits = [
  "Uniform color results",
  "High color fastness",
  "Sustainable dyeing practices",
  "International quality standards",
];

export default function Dyeing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="dyeing" ref={ref} className="relative py-24 lg:py-32 bg-cream dark:bg-navy-light/20 scroll-mt-24">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Service 03
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-white mb-6">
            Dyeing{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Services
            </span>
          </h2>
          <p className="text-silver-dark text-lg leading-relaxed">
            Professional fabric dyeing solutions leveraging advanced technologies for cotton and
            polyester, delivering uniform colors with exceptional fastness.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal/20 flex items-center justify-center">
                <Droplets className="w-5 h-5 text-teal" />
              </div>
              <h3 className="text-2xl font-bold text-navy dark:text-white">Cotton Dyeing</h3>
            </div>
            <div className="space-y-3">
              {cottonServices.map((svc, i) => {
                const Icon = svc.icon;
                return (
                  <motion.div
                    key={svc.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-navy border border-silver-light/20 hover:border-teal/30 transition-all"
                  >
                    <Icon className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-navy dark:text-white text-sm">{svc.label}</h4>
                      <p className="text-xs text-silver-dark mt-0.5">{svc.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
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
                {isInView && <source src="/WhatsApp Video 2026-07-06 at 12.30.19 PM.mp4" type="video/mp4" />}
              </video>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-teal/20 flex items-center justify-center">
              <Palette className="w-5 h-5 text-teal" />
            </div>
            <h3 className="text-2xl font-bold text-navy dark:text-white">Polyester Dyeing</h3>
          </div>
          <div className="space-y-3">
            {polyesterServices.map((svc, i) => {
              const Icon = svc.icon;
              return (
                <motion.div
                  key={svc.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1, duration: 0.5 }}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-navy border border-silver-light/20 hover:border-teal/30 transition-all"
                >
                  <Icon className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-navy dark:text-white text-sm">{svc.label}</h4>
                    <p className="text-xs text-silver-dark mt-0.5">{svc.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="p-8 rounded-2xl bg-gradient-to-r from-teal/10 via-teal/5 to-transparent border border-teal/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-5 h-5 text-teal" />
            <h3 className="font-semibold text-navy dark:text-white">Quality Benefits</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {benefits.map((b) => (
              <div key={b} className="flex items-center gap-2 text-sm text-silver-dark">
                <CheckCircle className="w-4 h-4 text-teal flex-shrink-0" />
                {b}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
