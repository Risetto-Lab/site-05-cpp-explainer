import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guide — CPP Explainer",
  description: "Build notes for the Construction Phase Plan explainer site.",
};

const PALETTE = [
  { hex: "#F5F4F0", label: "Background — warm paper" },
  { hex: "#12233D", label: "Ink — deep navy" },
  { hex: "#E8A33D", label: "Accent — amber" },
  { hex: "#C64A2C", label: "Warning — brick red (sparing)" },
  { hex: "#8B93A0", label: "Muted — slate (dark surfaces only)" },
];

const LIBRARIES = ["next", "tailwindcss", "gsap", "lucide-react"];

export default function GuidePage() {
  return (
    <main id="main" className="min-h-[100svh] w-full bg-bg px-6 py-28 sm:px-12">
      <div className="mx-auto max-w-3xl">
        <span className="text-xs uppercase tracking-[0.3em] text-ink/70">Site Factory — Site 05</span>
        <h1 className="mt-4 font-display text-4xl font-bold tracking-tight sm:text-5xl">
          CPP Explainer
        </h1>
        <p className="mt-4 text-lg text-ink/70">
          A single-page educational explainer of the Construction Phase Plan under CDM 2015, built
          around a scroll-drawn SVG site-boundary line.
        </p>

        <section className="mt-12">
          <h2 className="font-display text-xl font-bold">Aesthetic</h2>
          <p className="mt-2 text-ink/70">
            Editorial civic explainer — warm paper background, deep navy ink, amber accents and a
            site-plan/boundary-line motif. Reads like well-set guidance documentation rather than a
            product page; the single brick-red warning colour is reserved for section eyebrows and
            the one &ldquo;don&rsquo;t start without a plan&rdquo; callout.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold">Advanced technique</h2>
          <p className="mt-2 text-ink/70">
            A GSAP ScrollTrigger-scrubbed SVG path draw: a single &ldquo;site boundary&rdquo; line
            draws itself via <code className="rounded bg-white/70 px-1.5 py-0.5 text-sm">stroke-dashoffset</code>{" "}
            as you scroll through the five project stages. The path isn&rsquo;t hardcoded — it&rsquo;s
            generated at runtime from the measured positions of the five stage markers (with a
            ResizeObserver rebuilding it on layout change), so the crenellated jogs stay glued to the
            markers at every breakpoint. Markers pop in with per-stage triggers; a sticky progress
            rail tracks the active stage on desktop and collapses to a fixed top progress bar on
            mobile. Under <code className="rounded bg-white/70 px-1.5 py-0.5 text-sm">prefers-reduced-motion</code>{" "}
            the whole thing renders as a static, fully-drawn stage list.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold">Palette</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            {PALETTE.map((c) => (
              <div
                key={c.hex}
                className="flex items-center gap-2 rounded-full bg-white/70 py-1.5 pl-1.5 pr-4 ring-1 ring-ink/10"
              >
                <span
                  className="h-7 w-7 rounded-full border border-ink/10"
                  style={{ backgroundColor: c.hex }}
                  aria-hidden
                />
                <span className="text-xs font-bold text-ink/70">
                  {c.hex} <span className="font-normal text-ink/70">— {c.label}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold">Type pairing</h2>
          <p className="mt-2 text-ink/70">
            <span className="font-display font-bold">Bricolage Grotesque</span> for display,{" "}
            <span className="font-semibold">Source Sans 3</span> for body — both via{" "}
            <code className="rounded bg-white/70 px-1.5 py-0.5 text-sm">next/font/google</code>.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold">Libraries</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {LIBRARIES.map((lib) => (
              <span key={lib} className="rounded-full bg-accent/25 px-3 py-1 text-xs font-bold text-ink/70">
                {lib}
              </span>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold">Assets</h2>
          <p className="mt-2 text-ink/70">
            No raster assets at all — the hero underline, the boundary line and the favicon are
            hand-written inline SVG, and everything else is lucide-react icons. All copy is
            paraphrased in plain English from public HSE guidance (L153) and gov.uk, cited by name
            only — no document text reproduced (clean-room rules).
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-xl font-bold">Lessons</h2>
          <p className="mt-2 text-ink/70">
            Generating the SVG path from measured DOM marker positions (instead of hardcoding a
            viewBox path and hoping the layout matches) keeps the line pinned to its markers at any
            viewport and content length — and makes the scrub length calculation trivial via{" "}
            <code className="rounded bg-white/70 px-1.5 py-0.5 text-sm">getTotalLength()</code>. Also:
            the muted slate <code className="rounded bg-white/70 px-1.5 py-0.5 text-sm">#8B93A0</code>{" "}
            fails 4.5:1 contrast on the paper background, so it&rsquo;s reserved for text on the dark
            navy footer/CTA where it passes comfortably.
          </p>
        </section>

        <Link href="/" className="mt-14 inline-block font-display text-lg font-bold text-warn-deep hover:underline">
          ← Back to the explainer
        </Link>
      </div>
    </main>
  );
}
