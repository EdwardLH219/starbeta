"use client";

import { Lightbulb, Target, Maximize } from "lucide-react";
import { Reveal, RevealStagger } from "@/components/shared/reveal";

const criteria = [
  {
    icon: Lightbulb,
    title: "Breakthrough Ideas",
    description:
      "You've identified a problem that AI can solve in a way that wasn't possible two years ago. Your insight isn't incremental — it's structural.",
  },
  {
    icon: Target,
    title: "Clear Market Need",
    description:
      "You know exactly who needs this, why they need it now, and what they're currently doing without it. Conviction from evidence, not enthusiasm alone.",
  },
  {
    icon: Maximize,
    title: "Global Scale Ambition",
    description:
      "You're not building a feature. You're building a company. You want to serve millions, not dozens — and you want a partner who's done it before.",
  },
];

export function WhoWeWorkWithSection() {
  return (
    <section id="founders" className="py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 lg:px-16">
        <Reveal>
          <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.08em] text-ink-500">
            Who We Partner With
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mx-auto max-w-[800px] text-center text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-ink-950">
            We Partner With Exceptional AI‑Native&nbsp;Entrepreneurs
          </h2>
        </Reveal>

        <RevealStagger
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3"
          staggerDelay={0.12}
          baseDelay={0.1}
        >
          {criteria.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center rounded-[20px] border border-ink-100 p-8 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-ink-200 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-ink-50">
                <item.icon
                  className="h-6 w-6 text-ink-950"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-xl font-semibold tracking-[-0.01em] text-ink-950 md:text-[28px] md:leading-[1.14]">
                {item.title}
              </h3>
              <p className="mt-3 text-[17px] leading-[1.53] text-ink-600">
                {item.description}
              </p>
            </div>
          ))}
        </RevealStagger>

        <Reveal delay={0.4}>
          <div className="mt-16 flex flex-col items-center gap-3">
            <a
              href="#apply"
              className="inline-flex h-12 items-center rounded-full bg-ink-950 px-8 text-sm font-semibold uppercase tracking-[0.04em] text-ink-0 transition-transform duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Apply Now
            </a>
            <p className="text-sm text-ink-500">
              If you&rsquo;re building a serious AI venture, StarBeta provides
              the architecture and platform to take it to market.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
