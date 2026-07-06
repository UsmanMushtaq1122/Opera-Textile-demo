"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Hassan",
    role: "CEO, TextileExport Ltd.",
    content:
      "Opera Textile has been our trusted partner for over 5 years. Their digital printing quality is exceptional, and they consistently deliver on time. A world-class manufacturer.",
    rating: 5,
  },
  {
    name: "Sarah Chen",
    role: "Procurement Manager, FashionHub International",
    content:
      "The sublimation printing from Opera Textile is unmatched. The colors are vibrant, the details are sharp, and the wash fastness is remarkable. Highly recommended.",
    rating: 5,
  },
  {
    name: "Muhammad Ali",
    role: "Director, Premium Garments",
    content:
      "We've worked with many textile mills, but Opera Textile stands out for their quality control and consistency. Their dyeing services have transformed our product line.",
    rating: 5,
  },
  {
    name: "Emma Watson",
    role: "Founder, EcoWear Studio",
    content:
      "What impressed me most is their commitment to sustainable manufacturing. We get premium quality fabrics with eco-friendly processes. A perfect alignment with our values.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(0);
  const [paused, setPaused] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval>>(undefined);
  const containerRef = useRef<HTMLDivElement>(null);

  const startInterval = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
  };

  useEffect(() => {
    startInterval();
    return () => clearInterval(intervalRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (paused) {
      clearInterval(intervalRef.current);
    } else {
      startInterval();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused]);

  const goTo = (index: number) => {
    setDirection(index > current ? 1 : -1);
    setCurrent(index);
    if (!paused) startInterval();
  };

  const goNext = () => {
    setDirection(1);
    setCurrent((prev) => (prev + 1) % testimonials.length);
    if (!paused) startInterval();
  };

  const goPrev = () => {
    setDirection(-1);
    setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    if (!paused) startInterval();
  };

  const variants = {
    enter: (dir: number) => ({ x: dir > 0 ? 200 : -200, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -200 : 200, opacity: 0 }),
  };

  return (
    <section
      id="testimonials"
      ref={containerRef}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative py-24 lg:py-32 bg-white dark:bg-navy/50 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-white mb-6">
            What Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Clients Say
            </span>
          </h2>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          <div className="relative overflow-hidden px-4">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: "easeInOut" }}
                className="text-center"
              >
                <Quote className="w-12 h-12 text-teal/30 mx-auto mb-6" />
                <p className="text-lg sm:text-xl text-navy dark:text-white leading-relaxed mb-8 italic">
                  &ldquo;{testimonials[current].content}&rdquo;
                </p>
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(testimonials[current].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-teal text-teal" />
                  ))}
                </div>
                <div>
                  <h4 className="font-bold text-navy dark:text-white">{testimonials[current].name}</h4>
                  <p className="text-sm text-silver-dark">{testimonials[current].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={goPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 p-3 rounded-full bg-cream dark:bg-navy border border-silver-light/20 hover:border-teal/30 text-navy dark:text-white transition-all"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={goNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 p-3 rounded-full bg-cream dark:bg-navy border border-silver-light/20 hover:border-teal/30 text-navy dark:text-white transition-all"
            aria-label="Next testimonial"
          >
            <ChevronRight size={20} />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === current ? "bg-teal w-8" : "bg-silver-light/50 hover:bg-silver-light"
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
