const steps = [
  {
    n: "01",
    title: "Emit",
    body: "Your services POST a structured event — actor, action, resource, metadata — to a single endpoint.",
  },
  {
    n: "02",
    title: "Chain",
    body: "Prohori hashes the event together with the previous event's hash, linking it into the tenant's chain.",
  },
  {
    n: "03",
    title: "Seal",
    body: "The record is appended and never updated or deleted. The ledger only ever grows forward.",
  },
  {
    n: "04",
    title: "Verify",
    body: "Anyone with an auditor key can recompute the whole chain and get a yes-or-no integrity proof.",
  },
];

const blocks = [
  { id: "#001", prev: "GENESIS", hash: "9f2c…a41b" },
  { id: "#002", prev: "9f2c…a41b", hash: "3e7d…0c92" },
  { id: "#003", prev: "3e7d…0c92", hash: "b18a…77fe" },
];

export function HowItWorks() {
  return (
    <section id="how" className="bg-brand-deep py-24 text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              How it works
            </span>
            <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl">
              A chain, not a log file
            </h2>
            <p className="mt-4 text-lg text-white/70">
              Each event carries the fingerprint of the one before it. That single
              design choice is what makes the history provable instead of merely
              stored.
            </p>

            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2">
              {steps.map((s) => (
                <div key={s.n} className="bg-brand-deep p-6">
                  <span className="font-mono text-sm text-accent">{s.n}</span>
                  <h3 className="mt-2 font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/65">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="space-y-4">
              {blocks.map((b, i) => (
                <div key={b.id} className="relative">
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-sm font-semibold text-white">
                        event {b.id}
                      </span>
                      <span className="rounded-full bg-brand-light/15 px-3 py-1 text-[11px] font-semibold text-brand-light">
                        sealed
                      </span>
                    </div>
                    <dl className="mt-4 space-y-2 font-mono text-xs">
                      <div className="flex justify-between gap-4">
                        <dt className="text-white/45">prev_hash</dt>
                        <dd className="truncate text-white/70">{b.prev}</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-white/45">event_hash</dt>
                        <dd className="truncate text-accent-soft">{b.hash}</dd>
                      </div>
                    </dl>
                  </div>
                  {i < blocks.length - 1 && (
                    <div className="flex justify-center py-1">
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5 text-brand-light"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M12 5v14M6 13l6 6 6-6" />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
