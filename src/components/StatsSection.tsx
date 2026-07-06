"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Award, Users, Globe, Factory, ShieldCheck, Lightbulb, Clock, HeartHandshake } from "lucide-react";

const stats = [
  { value: 200, suffix: "+", label: "Happy Clients" },
  { value: 24, suffix: " Years", label: "Industry Experience" },
  { value: 50, suffix: "K+", label: "Meters Produced Monthly" },
  { value: 4, suffix: "", label: "International Certifications" },
];

const reasons = [
  { icon: ShieldCheck, label: "Premium Quality", desc: "Rigorous quality control at every stage of production" },
  { icon: Factory, label: "Advanced Technology", desc: "State-of-the-art machinery and digital workflows" },
  { icon: Users, label: "Expert Team", desc: "Skilled professionals with decades of combined experience" },
  { icon: HeartHandshake, label: "Client Partnership", desc: "Collaborative approach from concept to delivery" },
  { icon: Globe, label: "Sustainable Practices", desc: "Eco-friendly processes and responsible sourcing" },
  { icon: Award, label: "Certified Excellence", desc: "ISO 9001, OEKO-TEX, SGS & GOTS certified" },
  { icon: Clock, label: "On-Time Delivery", desc: "Reliable turnaround times you can count on" },
  { icon: Lightbulb, label: "Custom Solutions", desc: "Tailored approaches for every project requirement" },
];

function Counter({ value, suffix, isInView }: { value: number; suffix: string; isInView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1500;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stats" ref={ref} className="relative py-24 lg:py-32 scroll-mt-24">
      <div className="absolute inset-0 bg-navy" />
      <div className="absolute inset-0 bg-gradient-to-br from-teal/5 via-transparent to-indigo/5" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-teal/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-indigo/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto section-padding">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
                By the Numbers
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Trusted by{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
                  200+ Brands
                </span>{" "}
                Worldwide
              </h2>
              <p className="text-white/50 text-lg leading-relaxed max-w-md">
                Two decades of textile excellence, driven by innovation and an unwavering commitment to quality.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-2 gap-6 mt-12"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="p-5 rounded-xl bg-white/5 border border-white/5">
                  <p className="text-3xl sm:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
                    <Counter value={stat.value} suffix={stat.suffix} isInView={isInView} />
                  </p>
                  <p className="text-white/40 text-xs mt-1 tracking-wide">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-6 block">
              Why Choose Us
            </span>
            <div className="grid sm:grid-cols-2 gap-3">
              {reasons.map((reason, i) => {
                const Icon = reason.icon;
                return (
                  <motion.div
                    key={reason.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.05, duration: 0.5 }}
                    className="card-hover p-4 rounded-xl bg-white/5 border border-white/5 hover:border-teal/30 cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-lg bg-teal/20 flex items-center justify-center mb-3">
                      <Icon className="w-4 h-4 text-teal" />
                    </div>
                    <h3 className="text-white text-sm font-semibold mb-0.5">{reason.label}</h3>
                    <p className="text-white/40 text-xs leading-relaxed">{reason.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
