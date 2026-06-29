const tiers = [
  {
    name: "Starter",
    price: "৳0",
    cadence: "for the first tenant",
    blurb: "Everything you need to put your first service on the ledger.",
    features: [
      "1 tenant, 3 API keys",
      "Up to 100k events / month",
      "Hash-chain verification",
      "Community support",
    ],
    cta: "Start free",
    featured: false,
  },
  {
    name: "Growth",
    price: "৳18,000",
    cadence: "per month",
    blurb: "For teams approaching their first SOC 2 or ISO 27001 audit.",
    features: [
      "Unlimited tenants & keys",
      "5M events / month",
      "Role-based access control",
      "Export to SIEM & webhooks",
      "Priority support",
    ],
    cta: "Book a demo",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "annual",
    blurb: "Dedicated infrastructure, retention policy, and legal hold.",
    features: [
      "Volume event pricing",
      "PostgreSQL & WORM archival",
      "SSO / SAML / SCIM",
      "Signed external anchoring",
      "Dedicated success engineer",
    ],
    cta: "Talk to sales",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-sand py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">
            Pricing
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Pay for the events, not the audit panic
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            Start free and grow into compliance. Every plan ships with the full
            tamper-evident chain.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((t) => (
            <div
              key={t.name}
              className={`relative flex flex-col rounded-2xl border p-8 ${
                t.featured
                  ? "border-brand bg-brand-deep text-white shadow-2xl lg:-translate-y-3"
                  : "border-ink/10 bg-paper text-ink shadow-[var(--shadow-card)]"
              }`}
            >
              {t.featured && (
                <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-bold text-brand-deep">
                  Most popular
                </span>
              )}
              <h3 className="font-display text-lg font-semibold">{t.name}</h3>
              <p
                className={`mt-1 text-sm ${t.featured ? "text-white/65" : "text-ink-soft"}`}
              >
                {t.blurb}
              </p>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-4xl font-bold">{t.price}</span>
                <span
                  className={`text-sm ${t.featured ? "text-white/55" : "text-muted"}`}
                >
                  {t.cadence}
                </span>
              </div>

              <ul className="mt-7 flex-1 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <svg
                      viewBox="0 0 24 24"
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        t.featured ? "text-accent" : "text-brand"
                      }`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m5 13 4 4L19 7" />
                    </svg>
                    <span className={t.featured ? "text-white/85" : "text-ink-soft"}>
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`mt-8 rounded-full px-6 py-3 text-center text-sm font-bold transition-transform hover:-translate-y-0.5 ${
                  t.featured
                    ? "bg-accent text-brand-deep"
                    : "bg-brand text-white hover:bg-brand-dark"
                }`}
              >
                {t.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
