import { Copy, FileClock, Layers, TriangleAlert } from "lucide-react";
import Reveal from "@/components/Reveal";

const MISTAKES = [
  {
    icon: Copy,
    title: "The copy-paste plan",
    body: "A downloaded template still carrying another site's details. A plan that names the wrong access route, the wrong hazards — or the wrong site — protects nobody and impresses no inspector.",
  },
  {
    icon: FileClock,
    title: "Written once, never touched again",
    body: "The job changes — new trades, revised sequence, an unexpected discovery — but the plan stays frozen at week one. A construction phase plan is meant to be reviewed and updated as the work develops.",
  },
  {
    icon: Layers,
    title: "Eighty pages for a kitchen extension",
    body: "Bulk is not rigour. When the two arrangements that actually matter are buried in generic filler, nobody on site reads any of it. Proportionate and specific beats long and impressive.",
  },
  {
    icon: TriangleAlert,
    title: "Starting before it exists",
    body: "Writing the plan retrospectively — after the site is already running — defeats its purpose entirely. The plan must be in place before the construction phase begins.",
    warn: true,
  },
];

export default function CommonMistakes() {
  return (
    <section id="mistakes" aria-labelledby="mistakes-heading" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-warn-deep">03 — Common mistakes</p>
          <h2 id="mistakes-heading" className="mt-4 max-w-2xl font-display text-3xl font-bold sm:text-4xl">
            Where plans go wrong
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {MISTAKES.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.06}>
              <article
                className={`h-full rounded-xl border bg-white/60 p-7 ${
                  m.warn ? "border-warn/40" : "border-ink/10"
                }`}
              >
                <m.icon
                  className={`h-8 w-8 ${m.warn ? "text-warn" : "text-accent"}`}
                  aria-hidden
                  strokeWidth={1.75}
                />
                <h3 className="mt-4 font-display text-xl font-bold">{m.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{m.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
