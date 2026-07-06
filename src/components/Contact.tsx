"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, MessageCircle, Send, Loader2, AlertCircle } from "lucide-react";
import { siteConfig, formatPhone } from "@/lib/utils";
import { submitContactForm } from "@/app/actions/contact";

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim()) newErrors.name = "Name is required";
    if (!formState.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email))
      newErrors.email = "Invalid email format";
    if (!formState.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;
    setSubmitting(true);
    const result = await submitContactForm(formState);
    setSubmitting(false);
    if (result.success) {
      setSubmitted(true);
      setFormState({ name: "", email: "", phone: "", message: "" });
      setErrors({});
      setTimeout(() => setSubmitted(false), 5000);
    } else {
      setServerError(result.error || "Something went wrong. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" ref={ref} className="relative py-24 lg:py-32 bg-cream dark:bg-navy-light/20 scroll-mt-24">
      <div className="max-w-7xl mx-auto section-padding">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-teal font-semibold text-sm tracking-widest uppercase mb-4 block">
            Get in Touch
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy dark:text-white mb-4">
            Let&apos;s Bring Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal to-teal-light">
              Textile Vision
            </span>{" "}
            to Life
          </h2>
          <p className="text-silver-dark text-lg leading-relaxed">
            Ready to start your next project? Reach out to our team for a consultation and quote.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4 p-5 rounded-xl bg-white dark:bg-navy border border-silver-light/20">
                <div className="w-12 h-12 rounded-xl bg-teal/10 dark:bg-teal/20 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h4 className="font-semibold text-navy dark:text-white">Visit Us</h4>
                  <p className="text-sm text-silver-dark mt-1">{siteConfig.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl bg-white dark:bg-navy border border-silver-light/20">
                <div className="w-12 h-12 rounded-xl bg-teal/10 dark:bg-teal/20 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h4 className="font-semibold text-navy dark:text-white">Call Us</h4>
                  <a
                    href={`tel:${formatPhone(siteConfig.phone)}`}
                    className="text-sm text-teal hover:text-teal-light transition-colors mt-1 block"
                  >
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 p-5 rounded-xl bg-white dark:bg-navy border border-silver-light/20">
                <div className="w-12 h-12 rounded-xl bg-teal/10 dark:bg-teal/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-teal" />
                </div>
                <div>
                  <h4 className="font-semibold text-navy dark:text-white">Email Us</h4>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-sm text-teal hover:text-teal-light transition-colors mt-1 block"
                  >
                    {siteConfig.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={`https://wa.me/${formatPhone(siteConfig.whatsapp)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[200px] flex items-center justify-center gap-2 px-6 py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp Us
              </a>
              <a
                href={`tel:${formatPhone(siteConfig.phone)}`}
                className="flex-1 min-w-[200px] flex items-center justify-center gap-2 px-6 py-4 bg-teal hover:bg-teal-dark text-white font-semibold rounded-xl transition-all"
              >
                <Phone className="w-5 h-5" />
                Contact Sales
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl bg-white dark:bg-navy border border-silver-light/20 shadow-xl"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-teal/20 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-8 h-8 text-teal" />
                  </div>
                  <h3 className="text-xl font-bold text-navy dark:text-white mb-2">Thank You!</h3>
                  <p className="text-silver-dark">
                    We&apos;ll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <>
                  <h3 className="text-xl font-bold text-navy dark:text-white mb-6">
                    Send us a Message
                  </h3>
                  <div className="space-y-4">
                    {serverError && (
                      <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 text-sm">
                        <AlertCircle className="w-4 h-4 flex-shrink-0" />
                        {serverError}
                      </div>
                    )}
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-navy dark:text-white mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl bg-cream dark:bg-navy-light border ${
                          errors.name ? "border-red-400 focus:border-red-500 focus:ring-red-500" : "border-silver-light/20 focus:border-teal focus:ring-teal"
                        } text-navy dark:text-white placeholder:text-silver-dark focus:outline-none focus:ring-1 transition-colors text-sm`}
                        placeholder="Your name"
                      />
                      {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-navy dark:text-white mb-1.5">
                          Email
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formState.email}
                          onChange={handleChange}
                          className={`w-full px-4 py-3 rounded-xl bg-cream dark:bg-navy-light border ${
                            errors.email ? "border-red-400 focus:border-red-500 focus:ring-red-500" : "border-silver-light/20 focus:border-teal focus:ring-teal"
                          } text-navy dark:text-white placeholder:text-silver-dark focus:outline-none focus:ring-1 transition-colors text-sm`}
                          placeholder="your@email.com"
                        />
                        {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-sm font-medium text-navy dark:text-white mb-1.5">
                          Phone
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formState.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl bg-cream dark:bg-navy-light border border-silver-light/20 text-navy dark:text-white placeholder:text-silver-dark focus:outline-none focus:border-teal focus:ring-1 focus:ring-teal transition-colors text-sm"
                          placeholder="+92-300-xxxxxxx"
                        />
                      </div>
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-navy dark:text-white mb-1.5">
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={4}
                        value={formState.message}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 rounded-xl bg-cream dark:bg-navy-light border ${
                          errors.message ? "border-red-400 focus:border-red-500 focus:ring-red-500" : "border-silver-light/20 focus:border-teal focus:ring-teal"
                        } text-navy dark:text-white placeholder:text-silver-dark focus:outline-none focus:ring-1 transition-colors text-sm resize-none`}
                        placeholder="Tell us about your requirements..."
                      />
                      {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message}</p>}
                    </div>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full px-6 py-4 bg-teal hover:bg-teal-dark disabled:bg-silver text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          Send Message
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
