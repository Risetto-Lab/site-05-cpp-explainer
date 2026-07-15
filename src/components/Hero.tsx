"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDown } from "lucide-react";
import { useReducedMotion } from "@/lib/useReducedMotion";

export default function Hero() {
  const reduced = useReducedMotion();
  const underlineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = underlineRef.current;
    if (reduced || !path) return;
    const len = path.getTotalLength();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        path,
        { strokeDasharray: len, strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 1.1, delay: 0.4, ease: "power2.inOut" }
      );
    });
    return () => ctx.revert();
  }, [reduced]);

  return (
    <section className="mx-auto max-w-6xl px-6 pb-20 pt-24 sm:px-10 sm:pt-32">
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-warn-deep">
        CDM 2015 · A plain-English guide
      </p>
      <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
        What is a{" "}
        <span className="relative inline-block">
          Construction Phase&nbsp;Plan
          <svg
            aria-hidden
            className="absolute -bottom-2 left-0 h-[0.3em] w-full sm:-bottom-3"
            viewBox="0 0 400 24"
            preserveAspectRatio="none"
          >
            <path
              ref={underlineRef}
              d="M6 16 C 90 21, 230 5, 394 13"
              fill="none"
              stroke="#e8a33d"
              strokeWidth={8}
              strokeLinecap="round"
            />
          </svg>
        </span>
        ?
      </h1>
      <p className="mt-8 max-w-2xl text-xl leading-relaxed text-ink/70 sm:text-2xl">
        It&rsquo;s the document that sets out how your building work will be run safely — who&rsquo;s
        in charge, what the risks are, and how the site will be organised. Every UK construction
        project needs one <strong className="font-semibold text-ink">before work starts</strong>, no
        matter how small the job.
      </p>
      <div className="mt-10 flex flex-wrap items-center gap-4">
        <a
          href="#stages"
          className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 font-display font-semibold text-bg transition-colors hover:bg-ink/85"
        >
          Follow the five stages
          <ArrowDown className="h-4 w-4" aria-hidden />
        </a>
        <a
          href="#who-needs-one"
          className="rounded-full border border-ink/25 px-6 py-3 font-display font-semibold transition-colors hover:border-ink hover:bg-white/50"
        >
          Who needs one?
        </a>
      </div>
      <p className="mt-8 max-w-xl text-sm text-ink/70">
        Summarised in plain English from public guidance — HSE&rsquo;s L153 and gov.uk. Educational
        content, not legal advice.
      </p>
    </section>
  );
}
