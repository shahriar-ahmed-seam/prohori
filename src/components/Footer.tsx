import { Logo } from "./Logo";

const columns = [
  {
    title: "Platform",
    links: ["Audit ledger", "Hash chain", "Verification", "Access control"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Security", "Contact"],
  },
  {
    title: "Resources",
    links: ["Docs", "API reference", "Status", "Changelog"],
  },
];

export function Footer() {
  return (
    <footer className="bg-brand-deep text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              The tamper-evident audit ledger for teams that have to prove what
              happened. Designed and built in Dhaka, Bangladesh.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/55 transition-colors hover:text-accent"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-white/45">
            © {new Date().getFullYear()} Prohori Labs. All rights reserved.
          </p>
          <p className="font-bangla text-sm text-white/45">
            নিরাপত্তা ও আস্থার অডিট লেজার
          </p>
        </div>
      </div>
    </footer>
  );
}
