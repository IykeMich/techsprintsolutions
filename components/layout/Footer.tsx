import Container from "@/components/layout/Container";
import Logo from "@/components/ui/Logo";

const services = [
  { label: "Software Engineering", href: "#services" },
  { label: "AI Solutions", href: "#services" },
  { label: "Cloud Infrastructure", href: "#services" },
  { label: "Data Engineering", href: "#services" },
];

const company = [
  { label: "About", href: "#about" },
  { label: "Case Studies", href: "#work" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

const social = [
  { label: "LinkedIn", href: "#" },
  { label: "GitHub", href: "#" },
  { label: "X / Twitter", href: "#" },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="relative w-full overflow-hidden border-t border-night-border bg-night-soft"
    >
      {/* soft top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[120%] -translate-x-1/2 opacity-50 blur-3xl"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, color-mix(in srgb, var(--color-cyan) 18%, transparent) 0%, transparent 70%)",
        }}
      />

      <Container className="relative z-10 pt-20 pb-10">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-body text-slate-400">
              Engineering software, intelligent systems, and infrastructure for
              enterprises that refuse average.
            </p>
            <p className="mt-6 text-meta text-slate-500">
              Engineered in Texas · Deployed worldwide
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-eyebrow text-slate-200">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-[0.95rem] text-slate-400 transition-colors hover:text-cyan"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-eyebrow text-slate-200">Company</h3>
            <ul className="mt-5 space-y-3">
              {company.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    className="text-[0.95rem] text-slate-400 transition-colors hover:text-cyan"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-eyebrow text-slate-200">Connect</h3>
            <a
              href="mailto:hello@techsprint.solutions"
              className="mt-5 inline-block text-[0.95rem] font-medium text-cyan transition-colors hover:text-amber"
            >
              hello@techsprint.solutions
            </a>
            <ul className="mt-5 space-y-3">
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    className="text-[0.95rem] text-slate-400 transition-colors hover:text-cyan"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-night-border pt-8 text-meta text-slate-500 md:flex-row md:items-center">
          <span>© 2026 Techsprint Solutions. All systems engineered.</span>
          <span className="font-mono text-[0.75rem] tracking-wider text-slate-600">
            v3.0 / precision build
          </span>
        </div>
      </Container>
    </footer>
  );
}
