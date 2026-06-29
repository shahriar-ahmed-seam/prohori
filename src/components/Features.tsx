type Feature = {
  title: string;
  body: string;
  icon: React.ReactNode;
  span?: boolean;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const features: Feature[] = [
  {
    title: "Tamper-evident hash chain",
    body: "Every event stores the SHA-256 hash of the one before it. Alter a single historical record and every link downstream breaks — instantly detectable.",
    span: true,
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <rect x="3" y="9" width="7" height="6" rx="2" />
        <rect x="14" y="9" width="7" height="6" rx="2" />
        <path d="M10 12h4" />
      </svg>
    ),
  },
  {
    title: "Strict multi-tenancy",
    body: "Every record is scoped by tenant. One customer can never read or write another's data — isolation is enforced at the query layer.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M4 20V7l8-4 8 4v13" />
        <path d="M9 20v-6h6v6" />
      </svg>
    ),
  },
  {
    title: "Role-based access",
    body: "Writers append, auditors read and verify, admins manage keys. Least-privilege by default, enforced on every request.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5.5 20a6.5 6.5 0 0 1 13 0" />
      </svg>
    ),
  },
  {
    title: "Hashed API keys",
    body: "Keys are shown once and stored only as SHA-256 digests — never in plaintext, never recoverable from the database.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <circle cx="8" cy="14" r="4" />
        <path d="M11 11 20 2M17 5l2 2M14 8l2 2" />
      </svg>
    ),
  },
  {
    title: "Queryable in real time",
    body: "Filter by actor or action and paginate across millions of events. The full history is searchable, not just archived.",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <circle cx="11" cy="11" r="6" />
        <path d="m20 20-4-4" />
      </svg>
    ),
  },
  {
    title: "Continuous verification",
    body: "A single call recomputes the entire chain and reports exactly where — if anywhere — integrity broke. Proof on demand.",
    span: true,
    icon: (
      <svg viewBox="0 0 24 24" {...stroke}>
        <path d="M12 3 4 6v6c0 5 3.5 7.7 8 9 4.5-1.3 8-4 8-9V6l-8-3Z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

export function Features() {
  return (
    <section id="platform" className="bg-sand py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            The platform
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            An audit trail your auditors can&apos;t argue with
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Prohori turns scattered application logs into a single, trustworthy
            ledger — engineered around the pillars compliance teams are held to.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <article
              key={f.title}
              className={`group rounded-2xl border border-ink/10 bg-paper p-7 shadow-[var(--shadow-card)] transition-transform hover:-translate-y-1 ${
                f.span ? "lg:col-span-1" : ""
              }`}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand/8 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                <span className="h-6 w-6">{f.icon}</span>
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
