"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Leaf, Droplets, Recycle, Zap, BarChart3 } from "lucide-react";

const initiatives = [
  {
    icon: Leaf,
    label: "Eco-Friendly Printing",
    desc: "Water-based inks and low-impact processes that minimize environmental footprint.",
    stat: "60% less emissions",
  },
  {
    icon: Droplets,
    label: "Water Conservation",
    desc: "Advanced water recycling systems reducing consumption by significant margins.",
    stat: "40% water saved",
  },
  {
    icon: Recycle,
    label: "Sustainable Dyeing",
    desc: "Low-liquor ratio dyeing machines minimizing chemical and water usage.",
    stat: "Zero waste dyeing",
  },
  {
    icon: Zap,
    label: "Waste Reduction",
    desc: "Comprehensive recycling program for fabric waste and packaging materials.",
    stat: "85% waste diverted",
  },
  {
    icon: BarChart3,
    label: "Energy Efficiency",
    desc: "Energy-efficient machinery and solar-powered operations reducing carbon footprint.",
    stat: "30% energy saved",
  },
];

export default function Sustainability() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32 bg-gradient-to-br from-navy via-navy-light to-navy overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(13,148,136,0.08),transparent_50%)]" />

      <div className="max-w-7xl mx-auto section-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Sustainability
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Our Commitment to a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Greener Future
            </span>
          </h2>
          <p className="text-silver text-lg leading-relaxed">
            Sustainability is at the core of our operations. We continuously invest in
            eco-friendly technologies and processes to minimize our environmental impact.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {initiatives.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 * i, duration: 0.6 }}
                className="card-hover group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-teal/30 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-teal" />
                  </div>
                  <span className="text-xs font-semibold text-teal bg-teal/10 px-3 py-1 rounded-full">
                    {item.stat}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{item.label}</h3>
                <p className="text-sm text-silver leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="sm:col-span-2 lg:col-span-1 p-6 rounded-2xl bg-gradient-to-br from-teal/20 to-teal/5 border border-teal/30 flex flex-col items-center justify-center text-center"
          >
            <Leaf className="w-10 h-10 text-teal mb-3" />
            <p className="text-white font-semibold text-sm">Together for a</p>
            <p className="text-teal font-bold text-lg">Sustainable Tomorrow</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
