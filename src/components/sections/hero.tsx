"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex min-h-svh flex-col items-center justify-center px-5 pt-16 md:px-10">
      <div className="mx-auto max-w-[900px] text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 text-xs font-medium uppercase tracking-[0.08em] text-ink-500"
        >
          AI Venture Accelerator
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="text-[clamp(2.5rem,7vw,5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink-950"
        >
          Helping to Build the Next Generation of AI&nbsp;Companies
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-8 max-w-[640px] text-lg leading-relaxed text-ink-600 md:text-[21px] md:leading-[1.52]"
        >
          StarBeta is a venture accelerator where breakthrough AI ideas become
          globally scalable companies. Backed by decades of world-class R&D and
          technologies serving 200M+ users worldwide.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.75 }}
          className="mt-4 text-base font-medium italic text-ink-500"
        >
          For founders building what&rsquo;s next.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
        >
          <a
            href="#apply"
            className="inline-flex h-12 items-center rounded-full bg-ink-950 px-8 text-sm font-semibold uppercase tracking-[0.04em] text-ink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Apply to StarBeta
          </a>
          <a
            href="#why"
            className="inline-flex h-12 items-center gap-2 rounded-full border-[1.5px] border-ink-300 px-8 text-sm font-semibold text-ink-950 transition-all duration-200 hover:border-ink-950 hover:scale-[1.02] active:scale-[0.98]"
          >
            See How It Works
            <ArrowDown className="h-4 w-4" />
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="mt-6 text-sm text-ink-500"
        >
          Applications reviewed within 10 business days.
        </motion.p>
      </div>
    </section>
  );
}
