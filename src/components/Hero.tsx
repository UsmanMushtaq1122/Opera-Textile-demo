"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MessageSquare, ArrowRight, ShieldCheck, Award, Clock } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } },
  };

  const trustItems = [
    { icon: ShieldCheck, label: "ISO 9001 Certified" },
    { icon: Award, label: "OEKO-TEX Approved" },
    { icon: Clock, label: "Since 2000" },
  ];

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-center overflow-hidden bg-black scroll-mt-24">
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="w-full h-full object-cover"
          poster="/og-image.svg"
        >
          <source src="/digital printing.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto section-padding w-full pt-32 pb-20 lg:pb-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          <div className="max-w-xl">
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-white/80 text-xs font-medium tracking-wider uppercase mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse-glow" />
                Premium Textile Manufacturer
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-serif text-5xl sm:text-6xl lg:text-8xl font-bold text-white leading-[1.05] tracking-tight"
            >
              Textile
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
                Reimagined
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg sm:text-xl text-white/60 mt-6 max-w-lg leading-relaxed text-balance"
            >
              Delivering world-class digital printing, sublimation, and fabric dyeing with precision, speed, and sustainable practices.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-wrap gap-4 mt-8">
              <Link
                href="#services"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-teal to-teal-light hover:from-teal-dark hover:to-teal text-white font-semibold rounded-xl shadow-lg shadow-teal/25 hover:shadow-xl hover:shadow-teal/35 transition-all duration-300 text-sm active:scale-[0.97]"
              >
                Explore Services
                <ArrowRight size={16} />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 hover:border-teal/50 transition-all duration-300 text-sm active:scale-[0.97]"
              >
                <MessageSquare size={16} />
                Get a Quote
              </Link>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-white/10"
            >
              {trustItems.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-2.5 text-white/50 text-xs">
                    <Icon size={16} className="text-teal" />
                    <span className="tracking-wide">{item.label}</span>
                  </div>
                );
              })}
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="hidden lg:flex flex-col items-end gap-4"
          >
            <div className="glass-premium rounded-2xl p-6 max-w-xs w-full">
              <p className="text-white/40 text-xs font-medium uppercase tracking-widest mb-4">Certifications</p>
              <div className="space-y-3">
                {[
                  { label: "ISO 9001:2015", desc: "Quality Management" },
                  { label: "OEKO-TEX Standard 100", desc: "Safe Textiles" },
                  { label: "SGS Certified", desc: "Third-Party Verified" },
                  { label: "GOTS Compliant", desc: "Organic Standard" },
                ].map((cert) => (
                  <div key={cert.label} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-teal/10 flex items-center justify-center flex-shrink-0">
                      <ShieldCheck size={16} className="text-teal" />
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium leading-tight">{cert.label}</p>
                      <p className="text-white/40 text-xs">{cert.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
        >
          <div className="w-1 h-2.5 rounded-full bg-white/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}
