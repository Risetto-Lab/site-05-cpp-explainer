import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/Reveal";

// TODO: replace with real Etsy shop URL at launch
const ETSY_URL = "https://www.etsy.com/";

export default function Cta() {
  return (
    <section aria-labelledby="cta-heading" className="bg-ink text-bg">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10">
        <Reveal>
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-accent">
            04 — Start from a solid base
          </p>
          <h2 id="cta-heading" className="mt-4 max-w-2xl font-display text-3xl font-bold sm:text-4xl">
            Don&rsquo;t start from a blank page
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-bg/80">
            ProjectPack UK publishes a Construction Phase Plan template built around the same public
            HSE guidance this page summarises — structured so you fill in your project&rsquo;s
            specifics instead of wrestling with a blank document. Keep it proportionate, keep it
            yours.
          </p>
          <a
            href={ETSY_URL}
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 font-display font-semibold text-ink transition-colors hover:bg-accent/85"
          >
            Get the template on Etsy
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <p className="mt-5 text-sm text-muted">
            A template is a starting point, not a finished plan — it still needs your site&rsquo;s
            details to mean anything.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
