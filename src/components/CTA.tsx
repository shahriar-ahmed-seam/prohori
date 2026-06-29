export function CTA() {
  return (
    <section id="cta" className="bg-paper px-5 py-24 sm:px-8">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-brand-deep px-8 py-16 text-center text-white sm:px-16">
        <div className="absolute inset-0 grid-lines opacity-60" />
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Put your next audit on autopilot
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
            See Prohori chain a live event and verify it in under a minute. No
            credit card, no sales runaround.
          </p>
          <form className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              placeholder="you@company.com"
              aria-label="Work email"
              className="w-full rounded-full border border-white/20 bg-white/10 px-5 py-3.5 text-sm text-white placeholder:text-white/45 focus:border-accent focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-brand-deep transition-transform hover:-translate-y-0.5"
            >
              Book a demo
            </button>
          </form>
          <p className="mt-4 text-xs text-white/45">
            We&apos;ll never add you to a list you didn&apos;t ask for.
          </p>
        </div>
      </div>
    </section>
  );
}
