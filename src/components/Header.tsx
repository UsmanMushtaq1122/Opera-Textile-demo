"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Sun, Moon, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useTheme } from "@/lib/theme";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  {
    label: "Services",
    href: "#services",
    children: [
      { label: "Digital Printing", href: "#digital-printing" },
      { label: "Sublimation Printing", href: "#sublimation" },
      { label: "Dyeing Services", href: "#dyeing" },
    ],
  },
  { label: "Manufacturing", href: "#manufacturing" },
  { label: "Quality", href: "#quality" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#home");
  const [readProgress, setReadProgress] = useState(0);
  const { theme, toggle } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setReadProgress(docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const ids = navLinks.flatMap((l) => (l.children ? l.children.map((c) => c.href) : [l.href]));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id.slice(1));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed z-50 transition-all duration-500 ${
          scrolled
            ? "top-0 left-0 right-0 lg:top-4 lg:left-4 lg:right-4"
            : "top-0 left-0 right-0"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto transition-all duration-500 ${
            scrolled
              ? "glass-premium shadow-xl shadow-black/5 lg:rounded-2xl"
              : "bg-transparent"
          } section-padding`}
        >
          <nav className="flex items-center justify-between h-20 lg:h-16">
            <Link href="#home" className="flex items-center gap-2">
              <span className="font-serif text-2xl lg:text-xl font-bold text-navy dark:text-white tracking-tight">
                Opera Textile
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) =>
                link.children ? (
                  <div
                    key={link.label}
                    className="relative group"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      className={`flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                        scrolled
                          ? "text-navy dark:text-white hover:text-teal hover:bg-teal/5"
                          : "text-navy/80 dark:text-white/90 hover:text-teal"
                      } ${activeSection.startsWith("#services") ? "text-teal" : ""}`}
                    >
                      {link.label}
                      <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />
                    </button>
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.96 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-2 w-56 glass-premium rounded-xl shadow-2xl shadow-black/10 border border-white/20 dark:border-white/10 overflow-hidden"
                        >
                          {link.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className={`block px-5 py-3 text-sm transition-colors ${
                                activeSection === child.href
                                  ? "text-teal bg-teal/5"
                                  : "text-navy dark:text-white hover:bg-teal/5 hover:text-teal"
                              }`}
                              aria-current={activeSection === child.href ? "page" : undefined}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ) : (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                      scrolled
                        ? "text-navy dark:text-white hover:text-teal hover:bg-teal/5"
                        : "text-navy/80 dark:text-white/90 hover:text-teal"
                    } ${activeSection === link.href ? "text-teal" : ""}`}
                    aria-current={activeSection === link.href ? "page" : undefined}
                  >
                    {link.label}
                  </Link>
                )
              )}
              <button
                onClick={toggle}
                className={`p-2 rounded-lg transition-colors ml-2 ${
                  scrolled
                    ? "text-navy dark:text-white hover:bg-teal/5"
                    : "text-navy/80 dark:text-white/90 hover:text-teal"
                }`}
                aria-label="Toggle theme"
              >
                {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
              </button>
              <Link
                href="#contact"
                className="ml-3 px-5 py-2.5 bg-gradient-to-r from-teal to-teal-light hover:from-teal-dark hover:to-teal text-white text-sm font-semibold rounded-xl shadow-lg shadow-teal/20 hover:shadow-xl hover:shadow-teal/30 transition-all duration-300 flex items-center gap-2 active:scale-[0.97]"
              >
                <MessageSquare size={16} />
                Get a Quote
              </Link>
            </div>

            <div className="flex lg:hidden items-center gap-2">
              <button
                onClick={toggle}
                className={`p-2 rounded-lg transition-colors ${
                  scrolled
                    ? "text-navy dark:text-white"
                    : "text-navy dark:text-white"
                }`}
                aria-label="Toggle theme"
              >
                {theme === "light" ? <Moon size={20} /> : <Sun size={20} />}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={`p-2 rounded-lg transition-colors ${
                  scrolled
                    ? "text-navy dark:text-white"
                    : "text-navy dark:text-white"
                }`}
                aria-label="Toggle menu"
              >
                {mobileOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/5">
          <div
            className="h-full bg-gradient-to-r from-teal to-teal-light transition-all duration-150 ease-out"
            style={{ width: `${readProgress}%` }}
          />
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute top-0 right-0 bottom-0 w-full max-w-sm bg-white/95 dark:bg-navy/95 backdrop-blur-xl shadow-2xl"
            >
              <div className="section-padding pt-24 pb-8 h-full flex flex-col">
                <div className="space-y-1 flex-1">
                  {navLinks.map((link) =>
                    link.children ? (
                      <div key={link.label}>
                        <span className="block px-4 py-3 text-sm font-semibold text-navy dark:text-white border-b border-white/5">
                          {link.label}
                        </span>
                        <div className="ml-4 space-y-1 mt-1">
                          {link.children.map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              onClick={() => setMobileOpen(false)}
                              className={`block px-4 py-3 text-sm transition-colors rounded-lg ${
                                activeSection === child.href
                                  ? "text-teal bg-teal/5"
                                  : "text-silver-dark hover:text-teal hover:bg-teal/5"
                              }`}
                              aria-current={activeSection === child.href ? "page" : undefined}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`block px-4 py-3 text-sm font-medium transition-colors rounded-lg ${
                          activeSection === link.href
                            ? "text-teal bg-teal/5"
                            : "text-navy dark:text-white hover:text-teal hover:bg-teal/5"
                        }`}
                        aria-current={activeSection === link.href ? "page" : undefined}
                      >
                        {link.label}
                      </Link>
                    )
                  )}
                </div>
                <div className="space-y-3 pt-6 border-t border-white/10">
                  <Link
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="block w-full px-6 py-3.5 bg-gradient-to-r from-teal to-teal-light text-white text-sm font-semibold rounded-xl text-center transition-all shadow-lg shadow-teal/20 active:scale-[0.97]"
                  >
                    Get a Quote
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
