"use client";

import { Reveal } from "@/components/shared/reveal";
import { AnimatedCounter } from "@/components/shared/animated-counter";

const stats = [
  { target: 200, suffix: "M+", label: "Global Users Served" },
  { target: 150, suffix: "B+", label: "Transactions Processed" },
  { target: 15, suffix: "+", label: "Years of R&D" },
];

export function InfrastructureSection() {
  return (
    <section className="bg-ink-950 py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 lg:px-16">
        <Reveal>
          <p className="mb-4 text-center text-xs font-medium uppercase tracking-[0.08em] text-ink-500">
            Proven at Scale
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className="mx-auto max-w-[800px] text-center text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.06] tracking-[-0.025em] text-ink-0">
            Built on Systems Already Operating at Global&nbsp;Scale
          </h2>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-[600px] text-center text-lg leading-relaxed text-ink-400 md:text-[21px] md:leading-[1.52]">
            The technologies developed by our R&D lab currently power products
            used by hundreds of millions of people worldwide.
          </p>
        </Reveal>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-1 divide-ink-800 md:grid-cols-3 md:divide-x">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={0.15 + i * 0.12}>
              <div className="flex flex-col items-center py-8 md:py-0">
                <AnimatedCounter
                  target={stat.target}
                  suffix={stat.suffix}
                  className="text-[clamp(3rem,6vw,4rem)] font-bold tracking-[-0.025em] text-ink-0"
                />
                <p className="mt-2 text-sm font-medium uppercase tracking-[0.06em] text-ink-500">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.5}>
          <p className="mx-auto mt-16 max-w-[640px] text-center text-[17px] leading-[1.53] text-ink-400">
            Founders in the StarBeta ecosystem gain access to the experience,
            infrastructure, and operational playbooks that typically take decades
            to build.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
