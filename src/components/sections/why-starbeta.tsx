"use client";

import { Layers, Compass, Rocket, ShieldCheck } from "lucide-react";
import { Reveal, RevealStagger } from "@/components/shared/reveal";

const features = [
  {
    icon: Layers,
    title: "Elite Technical Architecture",
    description:
      "Infrastructure designed for millions — not duct tape designed for a demo. Systems that scale from day one.",
  },
  {
    icon: Compass,
    title: "Strategic Venture Design",
    description:
      "Market positioning, revenue architecture, and competitive moat — designed before you write a single line of code.",
  },
  {
    icon: Rocket,
    title: "Business Development Expertise",
    description:
      "Operational playbooks refined across 200M+ users — giving you the map to deploy capital and reach customers.",
  },
  {
    icon: ShieldCheck,
    title: "Capital & Advisory Support",
    description:
      "Funding paired with experienced operators and investors who've built at the intersection of AI and scale.",
  },
];

export function WhyStarBetaSection() {
  return (
    <section id="why" className="py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 lg:px-16">
        <Reveal>
          <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.08em] text-ink-500">
            Why StarBeta
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mx-auto max-w-[800px] text-center text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-ink-950">
            From Idea to Scalable Company. Fast.
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-[600px] text-center text-lg leading-relaxed text-ink-600 md:text-[21px] md:leading-[1.52]">
            Most startups fail not because of bad ideas, but because of poor
            architecture, unclear strategy, and slow execution. StarBeta solves
            this.
          </p>
        </Reveal>

        <RevealStagger
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2"
          staggerDelay={0.1}
          baseDelay={0.1}
        >
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-[20px] border border-ink-100 p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink-200 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
            >
              <feature.icon className="mb-5 h-6 w-6 text-ink-950" strokeWidth={1.5} />
              <h3 className="text-xl font-semibold tracking-[-0.01em] text-ink-950 md:text-[28px] md:leading-[1.14]">
                {feature.title}
              </h3>
              <p className="mt-3 text-[17px] leading-[1.53] text-ink-600">
                {feature.description}
              </p>
            </div>
          ))}
        </RevealStagger>

        <Reveal delay={0.3}>
          <p className="mx-auto mt-12 max-w-[680px] text-center text-[17px] leading-[1.53] text-ink-600">
            The result: a venture platform designed to build AI companies that
            scale globally from day one.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
