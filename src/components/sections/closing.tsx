"use client";

import { Reveal } from "@/components/shared/reveal";

export function ClosingSection() {
  return (
    <section
      id="apply"
      className="bg-ink-950 py-32 md:py-40 lg:py-48"
    >
      <div className="mx-auto max-w-[900px] px-5 text-center md:px-10">
        <Reveal>
          <h2 className="text-[clamp(2.25rem,6vw,5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-ink-0">
            Extraordinary Companies Don&rsquo;t Happen by&nbsp;Accident.
          </h2>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-6 text-[21px] leading-[1.52] text-ink-400 md:text-2xl">
            They are designed.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <a
            href="#apply"
            className="mt-12 inline-flex h-14 items-center rounded-full bg-ink-0 px-10 text-sm font-semibold uppercase tracking-[0.04em] text-ink-950 transition-all duration-200 hover:bg-ink-100 hover:scale-[1.02] active:scale-[0.98]"
          >
            Apply to StarBeta
          </a>
        </Reveal>

        <Reveal delay={0.45}>
          <div className="mt-16">
            <p className="text-lg font-semibold text-ink-500">StarBeta.ai</p>
            <p className="mt-1 text-sm text-ink-500">
              Where AI ventures are architected for scale.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
