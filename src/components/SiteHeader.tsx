import Link from "next/link";

export default function SiteHeader() {
  return (
    <header className="border-b border-ink/10">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 sm:px-10">
        <Link href="/" className="font-display text-lg font-bold tracking-tight">
          CPP<span className="text-accent">.</span>Explainer
        </Link>
        <nav aria-label="Main">
          <ul className="flex items-center gap-6 text-sm font-semibold">
            <li className="hidden sm:block">
              <a href="#stages" className="text-ink/70 transition-colors hover:text-ink">
                The five stages
              </a>
            </li>
            <li className="hidden sm:block">
              <a href="#who-needs-one" className="text-ink/70 transition-colors hover:text-ink">
                Who needs one
              </a>
            </li>
            <li className="hidden md:block">
              <a href="#mistakes" className="text-ink/70 transition-colors hover:text-ink">
                Common mistakes
              </a>
            </li>
            <li>
              <Link
                href="/guide"
                className="rounded-full border border-ink/25 px-4 py-1.5 transition-colors hover:border-ink"
              >
                Build guide
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
