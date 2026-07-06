"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Printer, Wind, Droplets, Microscope, Eye, ArrowRight } from "lucide-react";

const units = [
  {
    icon: Printer,
    label: "Digital Printing Unit",
    desc: "State-of-the-art digital printers for reactive and disperse printing with precision color management.",
    color: "from-teal/20 to-teal/5",
  },
  {
    icon: Wind,
    label: "Sublimation Printing Unit",
    desc: "High-speed sublimation production line with large-format capabilities and advanced heat transfer systems.",
    color: "from-indigo/20 to-indigo/5",
  },
  {
    icon: Droplets,
    label: "Dyeing Unit",
    desc: "Modern dyeing machinery for cotton and polyester with automated process control and monitoring.",
    color: "from-teal/20 to-teal/5",
  },
  {
    icon: Microscope,
    label: "Quality Control Lab",
    desc: "Fully equipped laboratory for color matching, fastness testing, and comprehensive fabric analysis.",
    color: "from-indigo/20 to-indigo/5",
  },
  {
    icon: Eye,
    label: "Fabric Inspection Dept",
    desc: "Dedicated inspection team ensuring every meter meets our rigorous quality standards before dispatch.",
    color: "from-teal/20 to-teal/5",
  },
];

export default function Manufacturing() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="manufacturing" ref={ref} className="relative py-24 lg:py-32 bg-white dark:bg-navy/50 overflow-hidden scroll-mt-24">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cream/50 dark:from-navy-light/10 to-transparent" />

      <div className="max-w-7xl mx-auto section-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Our Facilities
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-white mb-6">
            Manufacturing{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Excellence
            </span>
          </h2>
          <p className="text-silver-dark text-lg leading-relaxed">
            Our modern production facility is equipped with cutting-edge machinery across every
            stage of textile processing, ensuring superior quality and efficiency.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {units.map((unit, i) => {
            const Icon = unit.icon;
            return (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.6 }}
                className={`card-hover group relative overflow-hidden rounded-2xl p-6 lg:p-8 bg-gradient-to-br ${unit.color} border border-silver-light/20 hover:border-teal/30 cursor-pointer`}
              >
                <div className="relative z-10">
                  <div className="w-14 h-14 rounded-2xl bg-white dark:bg-navy shadow-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7 text-teal" />
                  </div>
                  <h3 className="text-xl font-bold text-navy dark:text-white mb-3">{unit.label}</h3>
                  <p className="text-silver-dark text-sm leading-relaxed">{unit.desc}</p>
                </div>
                <div className="absolute -bottom-6 -right-6 w-24 h-24 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Icon className="w-full h-full text-teal" />
                </div>
              </motion.div>
            );
          })}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="sm:col-span-2 lg:col-span-1 p-8 rounded-2xl bg-gradient-to-br from-navy to-navy-light border border-teal/20 flex flex-col justify-center items-center text-center"
          >
            <p className="text-silver-light text-sm mb-4">Want to see our facility?</p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-teal hover:text-teal-light font-semibold text-sm transition-colors group"
            >
              Schedule a visit
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
