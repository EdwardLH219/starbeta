"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

const navLinks = [
  { label: "About", href: "#why" },
  { label: "Platform", href: "#platform" },
  { label: "Founders", href: "#founders" },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-ink-0/80 backdrop-blur-xl border-b border-ink-100"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-5 md:px-10 lg:px-16">
          <Link
            href="/"
            className="text-[28px] font-bold tracking-tight text-ink-950"
          >
            StarBeta
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-600 transition-colors duration-200 hover:text-ink-950"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#apply"
              className="inline-flex h-10 items-center rounded-full bg-ink-950 px-5 text-sm font-semibold text-ink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Apply to StarBeta
            </a>
          </nav>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="flex h-10 w-10 items-center justify-center md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6 text-ink-950" />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-ink-0"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <Link
                href="/"
                className="text-[28px] font-bold tracking-tight text-ink-950"
                onClick={() => setMobileOpen(false)}
              >
                StarBeta
              </Link>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex h-10 w-10 items-center justify-center"
                aria-label="Close menu"
              >
                <X className="h-6 w-6 text-ink-950" />
              </button>
            </div>
            <nav className="flex flex-col items-center gap-6 pt-16">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.4 }}
                  className="text-3xl font-semibold text-ink-950"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#apply"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                className="mt-4 inline-flex h-12 items-center rounded-full bg-ink-950 px-8 text-base font-semibold text-ink-0"
              >
                Apply to StarBeta
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
