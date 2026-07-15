"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  {
    id: "pre-construction",
    title: "Pre-construction",
    tagline: "Before anyone sets foot on site",
    body: "The client and designers hand over what they already know about the site — drawings, surveys, existing services, and known hazards such as asbestos or fragile roofs. The contractor uses that pre-construction information to draft the plan. It has to exist before the construction phase begins, not be written up afterwards.",
  },
  {
    id: "mobilisation",
    title: "Mobilisation",
    tagline: "Turning a document into arrangements",
    body: "The plan becomes practical: who runs site inductions, what happens in an emergency, where first aid sits, and how welfare will be provided from the very first day. On projects with more than one contractor, the principal contractor owns and maintains the plan.",
  },
  {
    id: "site-set-up",
    title: "Site set-up",
    tagline: "The first days on the ground",
    body: "Securing the boundary, putting up signage, separating people from moving plant, and getting welfare facilities — toilets, washing, somewhere dry to rest and eat — in place. The plan describes these arrangements before they are built, so nothing is improvised on day one.",
  },
  {
    id: "works-in-progress",
    title: "Works in progress",
    tagline: "A live document, not a shelf document",
    body: "As trades change, sequences shift and new risks appear, the plan is reviewed and updated to match. Method statements are coordinated against it and briefings keep the workforce in the loop. A plan frozen at week one stops protecting anyone by week six.",
  },
  {
    id: "handover",
    title: "Handover",
    tagline: "Finishing properly",
    body: "The site demobilises safely and the useful information — as-built drawings, residual hazards, maintenance requirements — feeds into the health and safety file the client keeps for future work on the building. What worked and what didn't becomes the starting point for the next plan.",
  },
];

export default function StageScroller() {
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const trackRef = useRef<SVGPathElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const barFillRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLLIElement | null)[]>([]);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const list = listRef.current;
    const svg = svgRef.current;
    const track = trackRef.current;
    const path = pathRef.current;
    if (!list || !svg || !track || !path) return;

    const lenRef = { current: 0 };

    // The boundary line is generated from the measured marker positions, so it
    // stays glued to the markers at every breakpoint and content length.
    const buildPath = () => {
      const box = list.getBoundingClientRect();
      const points = markerRefs.current.map((m) => {
        const r = m!.getBoundingClientRect();
        return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2 };
      });
      svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
      let d = `M ${points[0].x} 0 L ${points[0].x} ${points[0].y}`;
      for (let i = 1; i < points.length; i++) {
        const prev = points[i - 1];
        const cur = points[i];
        const jogY = prev.y + (cur.y - prev.y) * 0.5;
        const jogX = prev.x + (i % 2 === 0 ? 22 : 38);
        d += ` L ${prev.x} ${jogY} L ${jogX} ${jogY} L ${jogX} ${jogY + 30} L ${cur.x} ${jogY + 30} L ${cur.x} ${cur.y}`;
      }
      d += ` L ${points[points.length - 1].x} ${box.height}`;
      track.setAttribute("d", d);
      path.setAttribute("d", d);
      return path.getTotalLength();
    };

    lenRef.current = buildPath();

    if (reduced) {
      path.style.strokeDasharray = "none";
      path.style.strokeDashoffset = "0";
      const observer = new ResizeObserver(() => buildPath());
      observer.observe(list);
      return () => observer.disconnect();
    }

    path.style.strokeDasharray = `${lenRef.current}`;
    path.style.strokeDashoffset = `${lenRef.current}`;

    let drawTrigger: ScrollTrigger | undefined;
    const ctx = gsap.context(() => {
      drawTrigger = ScrollTrigger.create({
        trigger: list,
        start: "top 72%",
        end: "bottom 62%",
        onUpdate(self) {
          path.style.strokeDashoffset = `${lenRef.current * (1 - self.progress)}`;
        },
      });

      STAGES.forEach((_, i) => {
        const marker = markerRefs.current[i];
        const panel = panelRefs.current[i];
        const stage = stageRefs.current[i];
        if (!marker || !panel || !stage) return;

        gsap.fromTo(
          marker,
          { scale: 0 },
          {
            scale: 1,
            duration: 0.5,
            ease: "back.out(2.2)",
            scrollTrigger: { trigger: stage, start: "top 68%", once: true },
          }
        );
        gsap.fromTo(
          panel,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: stage, start: "top 68%", once: true },
          }
        );
        ScrollTrigger.create({
          trigger: stage,
          start: "top 55%",
          end: "bottom 55%",
          onToggle(self) {
            if (self.isActive) setActive(i);
          },
        });
      });

      if (barRef.current && barFillRef.current) {
        const fill = barFillRef.current;
        const bar = barRef.current;
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top 75%",
          end: "bottom 45%",
          onUpdate(self) {
            gsap.set(fill, { scaleX: self.progress });
          },
          onToggle(self) {
            gsap.to(bar, { autoAlpha: self.isActive ? 1 : 0, duration: 0.25 });
          },
        });
      }

    }, sectionRef);

    const rebuild = () => {
      lenRef.current = buildPath();
      path.style.strokeDasharray = `${lenRef.current}`;
      path.style.strokeDashoffset = `${lenRef.current * (1 - (drawTrigger?.progress ?? 0))}`;
      ScrollTrigger.refresh();
    };
    const observer = new ResizeObserver(() => rebuild());
    observer.observe(list);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section ref={sectionRef} id="stages" aria-labelledby="stages-heading" className="relative scroll-mt-20">
      {/* Mobile progress bar — decorative mirror of scroll position */}
      <div
        ref={barRef}
        aria-hidden
        className="fixed inset-x-0 top-0 z-40 h-1 bg-ink/10 opacity-0 lg:hidden"
      >
        <div ref={barFillRef} className="h-full origin-left scale-x-0 bg-accent" />
      </div>

      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:gap-16">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-warn-deep">01 — The five stages</p>
          <h2 id="stages-heading" className="mt-4 max-w-xl font-display text-3xl font-bold sm:text-4xl">
            One plan, five stages of a project
          </h2>
          <p className="mt-4 max-w-xl text-lg text-ink/70">
            Follow the site boundary line. The plan is drafted before the site exists, and it stays in
            charge until the keys are handed back.
          </p>

          <div ref={listRef} className="relative mt-16">
            <svg
              ref={svgRef}
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              preserveAspectRatio="none"
            >
              <path ref={trackRef} fill="none" stroke="#12233d" strokeOpacity={0.12} strokeWidth={3} />
              <path ref={pathRef} fill="none" stroke="#e8a33d" strokeWidth={3.5} strokeLinejoin="round" />
            </svg>

            <ol className="relative">
              {STAGES.map((stage, i) => (
                <li
                  key={stage.id}
                  id={stage.id}
                  ref={(el) => {
                    stageRefs.current[i] = el;
                  }}
                  className="grid scroll-mt-28 grid-cols-[3.5rem_minmax(0,1fr)] gap-4 pb-16 last:pb-4 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-6"
                >
                  <div className="flex justify-center">
                    <div
                      ref={(el) => {
                        markerRefs.current[i] = el;
                      }}
                      className={`flex h-11 w-11 items-center justify-center rounded-full bg-ink font-display text-lg font-bold text-bg ring-4 transition-colors ${
                        active === i ? "ring-accent" : "ring-bg"
                      }`}
                    >
                      {i + 1}
                    </div>
                  </div>
                  <div
                    ref={(el) => {
                      panelRefs.current[i] = el;
                    }}
                    className="rounded-xl border border-ink/10 bg-white/60 p-6 sm:p-8"
                  >
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent-deep">
                      {stage.tagline}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold">{stage.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink/70">{stage.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Desktop progress rail */}
        <nav aria-label="Stage progress" className="hidden lg:block">
          <ol className="sticky top-28 space-y-1 border-l-2 border-ink/10 pl-5">
            {STAGES.map((stage, i) => (
              <li key={stage.id}>
                <a
                  href={`#${stage.id}`}
                  aria-current={active === i ? "step" : undefined}
                  className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                    active === i
                      ? "bg-ink font-semibold text-bg"
                      : "text-ink/70 hover:bg-ink/5 hover:text-ink"
                  }`}
                >
                  <span className="mr-2 font-display font-bold">{i + 1}</span>
                  {stage.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </div>
    </section>
  );
}
