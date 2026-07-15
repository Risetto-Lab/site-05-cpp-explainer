import { HardHat, Users, Home } from "lucide-react";
import Reveal from "@/components/Reveal";

const CASES = [
  {
    icon: HardHat,
    title: "One contractor on the job",
    body: "The contractor doing the work draws up the plan before the construction phase starts. For a small, low-risk job it can be short and simple — a few pages that actually match the site beat a thick generic binder.",
  },
  {
    icon: Users,
    title: "More than one contractor",
    body: "The client appoints a principal contractor, and the principal contractor owns the plan — writing it, keeping it current, and using it to coordinate everyone working on the site.",
  },
  {
    icon: Home,
    title: "Domestic projects too",
    body: "An extension, a loft conversion, a renovation for a homeowner — still construction work, still needs a plan. The duty simply sits with the contractor rather than the homeowner.",
  },
];

export default function WhoNeedsOne() {
  return (
    <section id="who-needs-one" aria-labelledby="who-heading" className="scroll-mt-20 bg-white/50">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-warn-deep">02 — Who needs one</p>
          <h2 id="who-heading" className="mt-4 max-w-2xl font-display text-3xl font-bold sm:text-4xl">
            Every project with construction work. Yes, including yours.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-ink/70">
            Under the CDM Regulations 2015 there is no minimum project size — what changes is who
            writes the plan and how much detail it needs. The rule of thumb: proportionate to the
            risk and scale of the work.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {CASES.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.08}>
              <article className="h-full rounded-xl border border-ink/10 bg-bg p-7">
                <c.icon className="h-8 w-8 text-accent" aria-hidden strokeWidth={1.75} />
                <h3 className="mt-4 font-display text-xl font-bold">{c.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{c.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="max-w-2xl rounded-r-xl border-l-4 border-warn bg-warn/5 p-5 font-semibold">
            Construction work should not start on site until the plan is in place. That timing is
            the whole point of the document.
          </p>
          <p className="mt-6 max-w-2xl text-sm text-ink/70">
            This section is a plain-English summary drawn from HSE&rsquo;s publication{" "}
            <strong className="text-ink/80">L153</strong> (guidance on the CDM Regulations 2015) and{" "}
            <strong className="text-ink/80">gov.uk</strong>. For the legal wording, go to the source
            documents — they&rsquo;re free.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
