import { Marquee } from "./Marquee";

const clients = [
  "Meghna Bank",
  "Shomoy Logistics",
  "Dhaka FinServ",
  "Padma Health",
  "Bengal Cloud",
  "Robi Systems",
  "Aarong Retail",
  "Surjo Energy",
];

const quotes = [
  {
    quote:
      "Our SOC 2 auditor used to spend a week reconciling logs. With Prohori they ran one verification call and signed off the same afternoon.",
    name: "Farhana Rahman",
    role: "Head of GRC, Dhaka FinServ",
  },
  {
    quote:
      "We needed proof, not promises. The hash chain means I can hand a regulator a record and demonstrate it was never touched.",
    name: "Tanvir Hossain",
    role: "CISO, Meghna Bank",
  },
  {
    quote:
      "Dropping events into one ledger from every microservice took an afternoon. The tenant isolation gave our enterprise customers exactly the assurance they wanted.",
    name: "Nusrat Jahan",
    role: "Platform Lead, Bengal Cloud",
  },
];

export function Testimonials() {
  return (
    <section className="bg-paper py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Trusted by security and compliance teams
        </p>
      </div>

      <div className="mt-8 border-y border-ink/8 py-7">
        <Marquee duration={42} reverse pauseOnHover>
          {clients.map((c, i) => (
            <span
              key={`${c}-${i}`}
              className="px-10 font-display text-lg font-semibold text-ink/30"
            >
              {c}
            </span>
          ))}
        </Marquee>
      </div>

      <div className="mx-auto mt-16 grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-3">
        {quotes.map((q) => (
          <figure
            key={q.name}
            className="flex flex-col rounded-2xl border border-ink/10 bg-sand/50 p-7"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-8 w-8 text-brand/30"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M10 7H5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h3v2a3 3 0 0 1-3 3H4v2h1a5 5 0 0 0 5-5V7Zm11 0h-5a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h3v2a3 3 0 0 1-3 3h-1v2h1a5 5 0 0 0 5-5V7Z" />
            </svg>
            <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-ink">
              {q.quote}
            </blockquote>
            <figcaption className="mt-6 border-t border-ink/8 pt-4">
              <span className="block font-semibold text-ink">{q.name}</span>
              <span className="text-sm text-muted">{q.role}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
