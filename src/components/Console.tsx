const events = [
  {
    time: "09:42:11",
    actor: "alice@acme.com",
    action: "user.login",
    resource: "console",
    tone: "neutral",
  },
  {
    time: "09:41:55",
    actor: "ci-deploy-bot",
    action: "config.update",
    resource: "billing-svc",
    tone: "warn",
  },
  {
    time: "09:39:02",
    actor: "rahim@acme.com",
    action: "data.export",
    resource: "customers.csv",
    tone: "signal",
  },
  {
    time: "09:36:48",
    actor: "admin@acme.com",
    action: "role.grant",
    resource: "auditor:fatima",
    tone: "neutral",
  },
  {
    time: "09:31:20",
    actor: "karim@acme.com",
    action: "key.revoke",
    resource: "ak_3f9c",
    tone: "warn",
  },
];

const toneMap: Record<string, string> = {
  neutral: "bg-brand/8 text-brand",
  warn: "bg-accent/15 text-[#9a6b00]",
  signal: "bg-signal/10 text-signal",
};

export function Console() {
  return (
    <section id="console" className="bg-sand py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            The console
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Read the whole story in one place
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Filter, paginate, and verify across millions of events without ever
            leaving the audit view.
          </p>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl border border-ink/10 bg-paper shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center gap-3 border-b border-ink/10 bg-sand/60 px-5 py-4">
            <div className="flex items-center gap-2 rounded-lg border border-ink/12 bg-paper px-3 py-2">
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-muted"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="11" cy="11" r="6" />
                <path d="m20 20-4-4" strokeLinecap="round" />
              </svg>
              <span className="text-sm text-muted">action: data.export</span>
            </div>
            <span className="rounded-lg border border-ink/12 bg-paper px-3 py-2 text-sm text-muted">
              actor: all
            </span>
            <span className="rounded-lg border border-ink/12 bg-paper px-3 py-2 text-sm text-muted">
              last 24h
            </span>
            <div className="ml-auto flex items-center gap-2 rounded-lg bg-brand/8 px-3 py-2">
              <span className="h-2 w-2 rounded-full bg-brand-light" />
              <span className="text-sm font-semibold text-brand">
                chain verified · 1,284,902 links
              </span>
            </div>
          </div>

          <div className="hidden grid-cols-[110px_1.4fr_1.4fr_1.4fr_90px] gap-4 border-b border-ink/8 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-muted md:grid">
            <span>Time</span>
            <span>Actor</span>
            <span>Action</span>
            <span>Resource</span>
            <span className="text-right">Proof</span>
          </div>

          <ul className="divide-y divide-ink/6">
            {events.map((e) => (
              <li
                key={e.time}
                className="grid grid-cols-2 gap-2 px-6 py-4 transition-colors hover:bg-sand/50 md:grid-cols-[110px_1.4fr_1.4fr_1.4fr_90px] md:items-center md:gap-4"
              >
                <span className="font-mono text-sm text-muted">{e.time}</span>
                <span className="truncate text-sm font-medium text-ink">
                  {e.actor}
                </span>
                <span>
                  <span
                    className={`inline-block rounded-md px-2.5 py-1 font-mono text-xs font-semibold ${toneMap[e.tone]}`}
                  >
                    {e.action}
                  </span>
                </span>
                <span className="truncate font-mono text-sm text-ink-soft">
                  {e.resource}
                </span>
                <span className="flex items-center justify-end gap-1.5 text-xs font-semibold text-brand-light">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="m5 13 4 4L19 7" />
                  </svg>
                  valid
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-between border-t border-ink/10 px-6 py-4 text-sm text-muted">
            <span>Showing 1–5 of 1,284,902</span>
            <div className="flex gap-2">
              <button className="rounded-lg border border-ink/12 px-3 py-1.5 text-ink-soft" disabled>
                Prev
              </button>
              <button className="rounded-lg border border-ink/12 bg-paper px-3 py-1.5 font-medium text-ink hover:border-brand hover:text-brand">
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
