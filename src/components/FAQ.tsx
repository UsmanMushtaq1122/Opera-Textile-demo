"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "What types of fabrics do you print on?",
    a: "We work with cotton, polyester, cotton-polyester blends, and various specialty fabrics. Our digital printing supports natural fibers while sublimation is ideal for polyester and blends.",
  },
  {
    q: "What is the minimum order quantity?",
    a: "We accommodate both small and large orders. Minimum order quantities vary by service — digital printing can handle short runs starting from 50 meters, while bulk dyeing orders typically start from 500 meters.",
  },
  {
    q: "How long does production typically take?",
    a: "Standard production takes 7-14 business days depending on order complexity and volume. Rush orders can be accommodated for an additional fee. We always provide a timeline estimate before starting.",
  },
  {
    q: "Do you offer color matching services?",
    a: "Yes. We use spectrophotometer technology for precision color matching, ensuring your brand colors are reproduced consistently across every production run.",
  },
  {
    q: "What quality certifications do you hold?",
    a: "We are ISO 9001:2015 certified for quality management, OEKO-TEX Standard 100 approved for safe textiles, SGS verified, and GOTS compliant for organic processing.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="faq" ref={ref} className="relative py-24 lg:py-32 bg-white dark:bg-navy/50 scroll-mt-24">
      <div className="max-w-3xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Got Questions?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy dark:text-white">
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Questions
            </span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1 * i, duration: 0.5 }}
              className="rounded-xl border border-silver-light/20 dark:border-white/10 overflow-hidden bg-white dark:bg-navy"
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left transition-colors hover:bg-cream/50 dark:hover:bg-white/5"
                aria-expanded={open === i}
              >
                <span className="text-sm font-semibold text-navy dark:text-white pr-4">{faq.q}</span>
                <span className="w-6 h-6 rounded-lg bg-teal/10 flex items-center justify-center flex-shrink-0 transition-transform duration-300" style={{ transform: open === i ? "rotate(180deg)" : "rotate(0deg)" }}>
                  {open === i ? <Minus size={14} className="text-teal" /> : <Plus size={14} className="text-teal" />}
                </span>
              </button>
              <div
                className="grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                style={{
                  gridTemplateRows: open === i ? "1fr" : "0fr",
                }}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-4 text-sm text-silver-dark leading-relaxed">{faq.a}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
