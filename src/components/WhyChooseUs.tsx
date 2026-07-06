"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Cpu,
  Users,
  Award,
  Leaf,
  BadgeDollarSign,
  Truck,
  Settings,
  Factory,
} from "lucide-react";

const features = [
  { icon: Cpu, label: "Advanced Machinery", desc: "Latest generation textile printing and dyeing equipment" },
  { icon: Users, label: "Experienced Workforce", desc: "Skilled professionals with years of industry expertise" },
  { icon: Award, label: "International Quality", desc: "Meeting and exceeding global quality benchmarks" },
  { icon: Leaf, label: "Sustainable Manufacturing", desc: "Eco-friendly processes and responsible production" },
  { icon: BadgeDollarSign, label: "Competitive Pricing", desc: "Premium quality at factory-direct prices" },
  { icon: Truck, label: "Fast Delivery", desc: "Reliable logistics ensuring on-time delivery worldwide" },
  { icon: Settings, label: "Customized Solutions", desc: "Tailored services to meet specific client requirements" },
  { icon: Factory, label: "Large Capacity", desc: "Massive production capacity for bulk orders" },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="relative py-24 lg:py-32 bg-navy overflow-hidden scroll-mt-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_rgba(13,148,136,0.06),transparent_60%)]" />

      <div className="max-w-7xl mx-auto section-padding relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Why Opera Textile
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Why Choose{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Opera Textile
            </span>
          </h2>
          <p className="text-silver text-lg leading-relaxed">
            We combine advanced technology, skilled expertise, and a commitment to excellence to
            deliver textile solutions that exceed expectations.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.05 * i, duration: 0.5 }}
                className="group p-6 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 hover:border-teal/30 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-teal/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6 text-teal" />
                </div>
                <h3 className="font-semibold text-white mb-1.5 text-sm">{feat.label}</h3>
                <p className="text-xs text-silver leading-relaxed">{feat.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
