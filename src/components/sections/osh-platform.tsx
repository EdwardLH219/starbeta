"use client";

import {
  FileText,
  GitBranch,
  Calendar,
  BarChart3,
  Crosshair,
} from "lucide-react";
import { Reveal, RevealStagger } from "@/components/shared/reveal";

const capabilities = [
  { icon: FileText, label: "Product and functional specifications" },
  { icon: GitBranch, label: "Technical architecture" },
  { icon: Calendar, label: "Development roadmaps" },
  { icon: BarChart3, label: "Financial models" },
  { icon: Crosshair, label: "Market deployment strategies" },
];

export function OshPlatformSection() {
  return (
    <section id="platform" className="py-24 md:py-32 lg:py-40">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Text */}
          <div>
            <Reveal>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.08em] text-ink-500">
                The Osh Platform
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <h2 className="text-[clamp(2rem,4.5vw,3rem)] font-bold leading-[1.08] tracking-[-0.02em] text-ink-950">
                From Concept to Deployment&nbsp;— Instantly
              </h2>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-6 space-y-4 text-[17px] leading-[1.53] text-ink-600">
                <p>
                  At the heart of StarBeta is our proprietary Osh Platform — an
                  end-to-end venture design system that rapidly converts ideas
                  into fully structured AI companies.
                </p>
                <p>
                  Using best-of-breed AI toolsets combined with proven
                  architectural frameworks, Osh generates:
                </p>
              </div>
            </Reveal>

            <RevealStagger
              className="mt-6 space-y-3"
              staggerDelay={0.08}
              baseDelay={0.25}
            >
              {capabilities.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 text-[17px] leading-[1.53] text-ink-800"
                >
                  <item.icon
                    className="h-5 w-5 shrink-0 text-ink-500"
                    strokeWidth={1.5}
                  />
                  <span>{item.label}</span>
                </div>
              ))}
            </RevealStagger>

            <Reveal delay={0.6}>
              <p className="mt-8 text-[17px] leading-[1.53] text-ink-600">
                This allows founders to move from idea to execution with
                institutional-grade clarity and speed.
              </p>
            </Reveal>
          </div>

          {/* Visual — abstract platform mockup */}
          <Reveal delay={0.3} y={0}>
            <div className="relative mx-auto w-full max-w-[520px] lg:mx-0">
              <div className="overflow-hidden rounded-[20px] border border-ink-100 bg-ink-950 p-6 shadow-xl md:p-8">
                {/* Mock top bar */}
                <div className="mb-6 flex items-center gap-2">
                  <div className="h-2.5 w-2.5 rounded-full bg-ink-700" />
                  <div className="h-2.5 w-2.5 rounded-full bg-ink-700" />
                  <div className="h-2.5 w-2.5 rounded-full bg-ink-700" />
                  <div className="ml-4 h-3 w-32 rounded-full bg-ink-800" />
                </div>

                {/* Mock content blocks */}
                <div className="space-y-4">
                  <div className="h-3 w-3/4 rounded-full bg-ink-800" />
                  <div className="h-3 w-1/2 rounded-full bg-ink-800" />

                  <div className="mt-6 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-ink-900 p-4">
                      <div className="h-2 w-12 rounded-full bg-ink-700" />
                      <div className="mt-3 h-6 w-16 rounded-md bg-ink-700" />
                    </div>
                    <div className="rounded-xl bg-ink-900 p-4">
                      <div className="h-2 w-16 rounded-full bg-ink-700" />
                      <div className="mt-3 h-6 w-12 rounded-md bg-ink-700" />
                    </div>
                  </div>

                  <div className="mt-4 space-y-2">
                    <div className="h-2 w-full rounded-full bg-ink-800" />
                    <div className="h-2 w-5/6 rounded-full bg-ink-800" />
                    <div className="h-2 w-4/6 rounded-full bg-ink-800" />
                  </div>

                  <div className="mt-6 flex gap-3">
                    <div className="h-8 w-24 rounded-full bg-ink-0" />
                    <div className="h-8 w-20 rounded-full border border-ink-700 bg-transparent" />
                  </div>
                </div>
              </div>

              {/* Ambient glow behind card */}
              <div className="absolute -inset-4 -z-10 rounded-[32px] bg-gradient-to-b from-ink-100 to-transparent opacity-60 blur-2xl" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
