import { Marquee } from "./Marquee";

const banglaWords = [
  "নিরাপত্তা",
  "স্বচ্ছতা",
  "আস্থা",
  "অখণ্ডতা",
  "জবাবদিহিতা",
  "সুরক্ষা",
];

const ledgerRows = [
  { actor: "alice@acme.com", action: "user.login", hash: "9f2c…a41b" },
  { actor: "ci-bot", action: "config.update", hash: "3e7d…0c92" },
  { actor: "rahim@acme.com", action: "data.export", hash: "b18a…77fe" },
  { actor: "admin@acme.com", action: "role.grant", hash: "5c40…d2a9" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-brand-deep text-white">
      <div className="absolute inset-0 grid-lines opacity-70" />
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand-light/20 blur-3xl" />
      <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:pb-28 lg:pt-24">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-accent-soft">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Built in Dhaka for global compliance teams
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Every action, on the record.{" "}
            <span className="text-accent">Provably untampered.</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75">
            Prohori is an append-only audit ledger that cryptographically chains
            every event. Capture who did what, when, and to which resource — then
            prove to any auditor that the record was never altered.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#pricing"
              className="rounded-full bg-accent px-7 py-3.5 text-center text-sm font-bold text-brand-deep transition-transform hover:-translate-y-0.5"
            >
              Book a demo
            </a>
            <a
              href="#how"
              className="rounded-full border border-white/20 px-7 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              See how the chain works
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-white/10 pt-8">
            {[
              { v: "100%", l: "tamper-evident" },
              { v: "<40ms", l: "median write" },
              { v: "SOC 2", l: "ready by design" },
            ].map((s) => (
              <div key={s.l}>
                <dt className="font-display text-2xl font-bold text-white">{s.v}</dt>
                <dd className="mt-1 text-xs uppercase tracking-wide text-white/55">
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/[0.04] p-1.5 shadow-2xl backdrop-blur-sm">
            <div className="rounded-xl bg-brand-deep/80 ring-1 ring-white/10">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-signal/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-brand-light/80" />
                <span className="ml-2 font-mono text-xs text-white/50">
                  prohori · ledger/acme
                </span>
              </div>
              <div className="space-y-2 p-4">
                {ledgerRows.map((row, i) => (
                  <div
                    key={row.hash}
                    className="flex items-center gap-3 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2.5"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-brand-light/15 font-mono text-[11px] text-brand-light">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-mono text-[13px] text-white/85">
                        {row.action}
                      </p>
                      <p className="truncate text-[11px] text-white/45">{row.actor}</p>
                    </div>
                    <span className="font-mono text-[11px] text-accent-soft">
                      {row.hash}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between rounded-lg bg-brand-light/10 px-3 py-2.5 text-xs">
                  <span className="font-semibold text-brand-light">
                    ✓ chain verified
                  </span>
                  <span className="font-mono text-white/50">4 / 4 links intact</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10 bg-brand-deep/60 py-4">
        <Marquee duration={32}>
          {banglaWords.map((w, i) => (
            <span key={`${w}-${i}`} className="flex items-center">
              <span className="font-bangla px-8 text-lg font-medium text-white/70">
                {w}
              </span>
              <span className="text-accent/60">◆</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
