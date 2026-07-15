import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="border-t border-bg/10 bg-ink text-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 text-sm sm:px-10 md:flex-row md:items-start md:justify-between">
        <div className="max-w-md space-y-3">
          <p className="font-display text-base font-bold text-bg">
            CPP<span className="text-accent">.</span>Explainer
          </p>
          <p>
            Written in plain English from public guidance: HSE&rsquo;s L153 and gov.uk. Educational
            content only — not legal advice, and not affiliated with or endorsed by HSE.
          </p>
          <p>© 2026 ProjectPack UK.</p>
        </div>
        <nav aria-label="Footer">
          <ul className="space-y-2">
            <li>
              <a href="#stages" className="transition-colors hover:text-bg">
                The five stages
              </a>
            </li>
            <li>
              <a href="#who-needs-one" className="transition-colors hover:text-bg">
                Who needs one
              </a>
            </li>
            <li>
              <a href="#mistakes" className="transition-colors hover:text-bg">
                Common mistakes
              </a>
            </li>
            <li>
              <Link href="/guide" className="transition-colors hover:text-bg">
                How this site was built
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </footer>
  );
}
