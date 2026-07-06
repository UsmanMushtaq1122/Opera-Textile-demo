"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Printer, Palette, Droplets, CheckCircle, Zap, Shield, Layers, Beaker, Factory } from "lucide-react";

const services = [
  {
    id: "digital-printing",
    label: "Digital Printing",
    icon: Printer,
    video: "/digital printing.mp4",
    subtitle: "Cotton & Polyester",
    description:
      "State-of-the-art digital printing for vibrant, detailed fabrics with rapid turnaround times and eco-friendly processes.",
    capabilities: [
      "High-resolution up to 2400 DPI",
      "Reactive & disperse inks",
      "Short to medium runs",
      "Custom designs & sampling",
    ],
    technologies: [
      { icon: Layers, label: "Advanced RIP Software", desc: "Precision color management and workflow optimization" },
      { icon: Shield, label: "Pre-Treatment Technology", desc: "Uniform ink absorption for consistent results" },
      { icon: Zap, label: "High-Speed Production", desc: "Industrial-grade printers for bulk orders" },
    ],
    benefits: [
      "Vibrant colors",
      "Sharp details",
      "Eco-friendly processes",
      "Fast turnaround times",
    ],
    highlight: "High-Resolution Printing • Up to 2400 DPI",
  },
  {
    id: "sublimation",
    label: "Sublimation Printing",
    icon: Palette,
    video: "/WhatsApp Video 2026-07-06 at 12.30.06 PM.mp4",
    subtitle: "Polyester & Blends",
    description:
      "Premium sublimation printing delivering vibrant, durable colors on polyester and blended fabrics.",
    capabilities: [
      "Full-color photographic quality",
      "All-over printing capability",
      "Fade & scratch resistant",
      "Sportswear & fashion focus",
    ],
    technologies: [
      { icon: Palette, label: "Disperse Dye Technology", desc: "Vibrant colors bonded at molecular level" },
      { icon: Factory, label: "Heat Press Calibration", desc: "Precise temperature & pressure control" },
      { icon: Layers, label: "Transfer Paper Engineering", desc: "Optimized ink release for sharp results" },
    ],
    benefits: [
      "Vibrant colors on polyester",
      "Permanent, no peeling",
      "Soft hand feel",
      "Eco-friendly process",
    ],
    highlight: "Full-Color Photographic Quality",
  },
  {
    id: "dyeing",
    label: "Dyeing Services",
    icon: Droplets,
    video: "/WhatsApp Video 2026-07-06 at 12.30.19 PM.mp4",
    subtitle: "Cotton & Polyester",
    description:
      "Professional fabric dyeing solutions leveraging advanced technologies for uniform colors with exceptional fastness.",
    capabilities: [
      "Reactive & disperse dyeing",
      "High-temperature dyeing",
      "Reduction clearing",
      "Color fastness testing",
    ],
    technologies: [
      { icon: Beaker, label: "Spectrophotometer Matching", desc: "Precision color matching with digital analysis" },
      { icon: Factory, label: "Bulk Production Capacity", desc: "Large-scale dyeing for commercial orders" },
      { icon: Shield, label: "Quality Control Systems", desc: "Comprehensive testing for uniformity & fastness" },
    ],
    benefits: [
      "Uniform color results",
      "High color fastness",
      "Sustainable dyeing practices",
      "International standards",
    ],
    highlight: "Precision Color Matching Technology",
  },
];

export default function ServicesTabs() {
  const [active, setActive] = useState("digital-printing");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const service = services.find((s) => s.id === active)!;
  const Icon = service.icon;

  return (
    <section id="services" ref={ref} className="relative py-24 lg:py-32 bg-cream dark:bg-navy-light/20 scroll-mt-24">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Our Expertise
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-white mb-6">
            Advanced{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Textile Services
            </span>
          </h2>
          <p className="text-silver-dark text-lg leading-relaxed">
            End-to-end textile solutions from digital printing to fabric dyeing, powered by cutting-edge technology.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {services.map((s) => {
            const TabIcon = s.icon;
            return (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all duration-300 active:scale-[0.97] ${
                  active === s.id
                    ? "bg-navy dark:bg-white text-white dark:text-navy shadow-lg shadow-navy/10"
                    : "bg-white dark:bg-navy text-navy dark:text-white border border-silver-light/20 dark:border-white/10 hover:border-teal/30 hover:shadow-md"
                }`}
              >
                <TabIcon size={16} />
                {s.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid lg:grid-cols-2 gap-12 items-center mb-12">
              <div className="relative">
                <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-navy shadow-2xl shadow-navy/10">
                  <video
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-cover"
                  >
                    {isInView && <source src={service.video} type="video/mp4" />}
                  </video>
                </div>
                <div className="absolute -bottom-4 -right-4 glass-premium rounded-xl px-4 py-3 shadow-xl">
                  <p className="text-navy dark:text-white text-sm font-semibold whitespace-nowrap">
                    {service.highlight}
                  </p>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-teal/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-teal" />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-navy dark:text-white">{service.label}</h3>
                    <p className="text-xs text-silver-dark">{service.subtitle}</p>
                  </div>
                </div>

                <p className="text-silver-dark text-sm leading-relaxed mb-6">{service.description}</p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {service.capabilities.map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-sm text-navy dark:text-white">
                      <CheckCircle size={14} className="text-teal flex-shrink-0" />
                      {cap}
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  {service.technologies.map((tech, i) => {
                    const TechIcon = tech.icon;
                    return (
                      <div
                        key={tech.label}
                        className="card-hover flex items-start gap-3 p-3.5 rounded-xl bg-white dark:bg-navy border border-silver-light/20 hover:border-teal/30 cursor-pointer"
                      >
                        <TechIcon className="w-5 h-5 text-teal mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-semibold text-navy dark:text-white text-sm">{tech.label}</h4>
                          <p className="text-xs text-silver-dark mt-0.5">{tech.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-white dark:bg-navy border border-silver-light/20">
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-5 h-5 text-teal" />
                <h3 className="font-semibold text-navy dark:text-white text-sm">Key Benefits</h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {service.benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm text-silver-dark">
                    <CheckCircle className="w-4 h-4 text-teal flex-shrink-0" />
                    {b}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
