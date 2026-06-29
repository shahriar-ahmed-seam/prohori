import { Marquee } from "./Marquee";

const frameworks = [
  "SOC 2 Type II",
  "ISO 27001",
  "HIPAA",
  "PCI-DSS",
  "GDPR",
  "ISO 27017",
  "NIST 800-53",
  "FedRAMP",
];

export function TrustBar() {
  return (
    <section className="border-b border-ink/10 bg-paper py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Mapped to the frameworks your auditors already ask about
        </p>
      </div>
      <div className="mt-7">
        <Marquee duration={36} pauseOnHover>
          {frameworks.map((f, i) => (
            <span key={`${f}-${i}`} className="flex items-center">
              <span className="px-8 font-display text-xl font-semibold text-ink/35">
                {f}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-brand/30" />
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
