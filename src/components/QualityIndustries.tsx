"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, Beaker, Ruler, Thermometer, Droplets, CheckCircle, Shirt, Building2, Stethoscope, Sofa, Car, Tent } from "lucide-react";

const qualityTests = [
  { icon: Beaker, label: "Color Fastness", desc: "Wash, light & rub fastness testing per ISO standards" },
  { icon: Ruler, label: "Dimensional Stability", desc: "Shrinkage and stretch testing after laundering" },
  { icon: Thermometer, label: "Heat Resistance", desc: "Sublimation and heat press durability testing" },
  { icon: Droplets, label: "Water Repellency", desc: "Spray and hydrostatic head water resistance tests" },
  { icon: ShieldCheck, label: "Chemical Safety", desc: "REACH and OEKO-TEX restricted substance screening" },
];

const industries = [
  { icon: Shirt, label: "Fashion & Apparel", desc: "Ready-to-wear, fast fashion, and designer collections" },
  { icon: Building2, label: "Home Textiles", desc: "Bedding, curtains, upholstery, and decorative fabrics" },
  { icon: Stethoscope, label: "Medical Textiles", desc: "Surgical gowns, drapes, and healthcare fabrics" },
  { icon: Sofa, label: "Furniture", desc: "Upholstery fabrics for residential and commercial furniture" },
  { icon: Car, label: "Automotive", desc: "Interior fabrics, seat covers, and headliners" },
  { icon: Tent, label: "Sportswear & Outdoor", desc: "Performance fabrics for activewear and gear" },
];

export default function QualityIndustries() {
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
            Quality First
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-white mb-6">
            Commitment to{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Quality
            </span>
          </h2>
          <p className="text-silver-dark text-lg leading-relaxed">
            Rigorous testing, international certifications, and unwavering standards ensure every meter meets expectations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-teal" />
              </div>
              <h3 className="text-2xl font-bold text-navy dark:text-white font-serif">Quality Testing</h3>
            </div>
            <p className="text-silver-dark text-sm mb-6 max-w-md">
              Every fabric batch undergoes comprehensive testing in our in-house laboratory to ensure it meets international standards.
            </p>
            <div className="space-y-3">
              {qualityTests.map((test, i) => {
                const Icon = test.icon;
                return (
                  <motion.div
                    key={test.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                    className="card-hover flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-navy border border-silver-light/20 hover:border-teal/30 cursor-pointer"
                  >
                    <Icon className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-navy dark:text-white text-sm">{test.label}</h4>
                      <p className="text-xs text-silver-dark mt-0.5">{test.desc}</p>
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
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-teal" />
              </div>
              <h3 className="text-2xl font-bold text-navy dark:text-white font-serif">Industries We Serve</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {industries.map((ind, i) => {
                const Icon = ind.icon;
                return (
                  <motion.div
                    key={ind.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.05, duration: 0.5 }}
                    className="card-hover p-5 rounded-xl bg-white dark:bg-navy border border-silver-light/20 hover:border-teal/30 hover:shadow-lg cursor-pointer"
                  >
                    <Icon className="w-6 h-6 text-teal mb-3" />
                    <h4 className="font-semibold text-navy dark:text-white text-sm mb-1">{ind.label}</h4>
                    <p className="text-xs text-silver-dark leading-relaxed">{ind.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="p-8 rounded-2xl bg-gradient-to-r from-teal/10 via-teal/5 to-transparent border border-teal/20"
        >
          <div className="flex flex-wrap items-center gap-8 justify-between">
            {[
              { label: "ISO 9001:2015", desc: "Quality Management" },
              { label: "OEKO-TEX 100", desc: "Safe Textiles" },
              { label: "SGS Certified", desc: "Third-Party Verified" },
              { label: "GOTS Compliant", desc: "Organic Standard" },
            ].map((cert) => (
              <div key={cert.label} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-teal flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-navy dark:text-white">{cert.label}</p>
                  <p className="text-xs text-silver-dark">{cert.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
