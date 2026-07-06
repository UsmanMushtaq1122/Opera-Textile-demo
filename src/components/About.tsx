"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Factory, Users, Award, ShieldCheck, Globe, Lightbulb } from "lucide-react";

const highlights = [
  {
    icon: Factory,
    label: "State-of-the-Art Facilities",
    desc: "Modern production facility equipped with the latest textile printing and dyeing machinery.",
  },
  {
    icon: Users,
    label: "Skilled Technical Team",
    desc: "Experienced engineers, designers, and technicians dedicated to quality.",
  },
  {
    icon: ShieldCheck,
    label: "Quality Assurance",
    desc: "Rigorous testing protocols ensuring every batch meets international standards.",
  },
  {
    icon: Globe,
    label: "Global Reach",
    desc: "Exporting premium textile products to markets across the globe.",
  },
  {
    icon: Award,
    label: "Industry Expertise",
    desc: "Years of specialized experience in textile printing and dyeing technologies.",
  },
  {
    icon: Lightbulb,
    label: "Innovation Driven",
    desc: "Continuous investment in R&D and sustainable manufacturing practices.",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="relative py-24 lg:py-32 bg-cream dark:bg-navy-light/20 scroll-mt-24">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            About Opera Textile
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-white mb-6">
            Engineering Excellence in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Textile Manufacturing
            </span>
          </h2>
          <p className="text-silver-dark text-lg leading-relaxed">
            With years of specialized expertise, Opera Textile has established itself as a premier
            textile printing and dyeing manufacturer. Our state-of-the-art facilities, skilled workforce,
            and commitment to innovation enable us to deliver world-class solutions that meet the
            evolving demands of the global textile industry.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.6 }}
                className="card-hover group p-6 rounded-2xl bg-white dark:bg-navy border border-silver-light/20 hover:border-teal/30 cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-teal/10 dark:bg-teal/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-teal" />
                </div>
                <h3 className="text-lg font-semibold text-navy dark:text-white mb-2">{item.label}</h3>
                <p className="text-silver-dark text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
