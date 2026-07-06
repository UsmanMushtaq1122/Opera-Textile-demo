"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { FlaskRoundIcon as Flask, Palette, Droplets, Activity, Globe, CheckCircle } from "lucide-react";

const tests = [
  { icon: Flask, label: "Fabric Testing", desc: "Comprehensive analysis of fabric strength, composition, and durability" },
  { icon: Palette, label: "Color Accuracy", desc: "Spectrophotometer-based color matching and consistency verification" },
  { icon: Droplets, label: "Wash Fastness", desc: "Rigorous washing tests ensuring color retention and fabric integrity" },
  { icon: Activity, label: "Production Monitoring", desc: "Real-time quality tracking across all production stages" },
  { icon: Globe, label: "International Compliance", desc: "Adherence to global textile quality and safety standards" },
];

const certifications = [
  { label: "ISO 9001", desc: "Quality Management" },
  { label: "OEKO-TEX", desc: "Eco-Friendly Textiles" },
  { label: "SGS Certified", desc: "Third-Party Testing" },
  { label: "GOTS Compliant", desc: "Organic Standards" },
];

export default function QualityAssurance() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="quality" ref={ref} className="relative py-24 lg:py-32 bg-cream dark:bg-navy-light/20 scroll-mt-24">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Quality Assurance
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-white mb-6">
            Commitment to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Quality
            </span>
          </h2>
          <p className="text-silver-dark text-lg leading-relaxed">
            Every meter of fabric undergoes rigorous testing and quality control to ensure it meets
            our exacting standards and your expectations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-4">
            {tests.map((test, i) => {
              const Icon = test.icon;
              return (
                <motion.div
                  key={test.label}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 * i, duration: 0.5 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-white dark:bg-navy border border-silver-light/20 hover:border-teal/30 transition-all"
                >
                  <div className="w-10 h-10 rounded-lg bg-teal/10 dark:bg-teal/20 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-navy dark:text-white text-sm">{test.label}</h4>
                    <p className="text-xs text-silver-dark mt-0.5">{test.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl bg-gradient-to-br from-teal/10 via-indigo/5 to-navy/10 border border-silver-light/20 p-8 flex flex-col justify-center">
              <h3 className="text-xl font-bold text-navy dark:text-white mb-6 text-center">
                Certifications & Compliance
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <div
                    key={cert.label}
                    className="p-4 rounded-xl bg-white dark:bg-navy border border-silver-light/20 text-center hover:border-teal/30 transition-all"
                  >
                    <CheckCircle className="w-6 h-6 text-teal mx-auto mb-2" />
                    <h4 className="font-bold text-navy dark:text-white text-sm">{cert.label}</h4>
                    <p className="text-xs text-silver-dark">{cert.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
