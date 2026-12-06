import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security",
  description:
    "How ClimateOS Africa protects accounts, tenant data and farm records.",
};

const CONTROLS = [
  {
    title: "Authentication",
    body: "Passwords are hashed with bcrypt. Login is throttled. Optional TOTP multi-factor authentication is available for every account. Sessions use short-lived access tokens and rotating refresh tokens in HttpOnly, SameSite cookies.",
  },
  {
    title: "Tenant isolation",
    body: "Every record carries a tenant identifier. The API derives the tenant from the signed token and enforces it in Prisma middleware, so a client cannot switch tenants by editing a request body. PostgreSQL row-level security policies add a second layer.",
  },
  {
    title: "Authorisation",
    body: "Role-based access control restricts operator routes. Farmers cannot read audit logs or export tenant data. Sensitive writes are validated and sanitised before they reach the database.",
  },
  {
    title: "Transport and headers",
    body: "Production runs behind TLS with HSTS. The web app sets a Content Security Policy, frame denial, MIME sniffing protection, a strict referrer policy and a restrictive permissions policy.",
  },
  {
    title: "Audit and monitoring",
    body: "Authentication and data changes are written to an audit log with actor, tenant, IP and user agent. Health and readiness endpoints expose database status without leaking secrets.",
  },
  {
    title: "Data minimisation",
    body: "Analytics is opt-in. Offline queues stay on the device and are removed after sync. Provider keys are read from environment variables and are never sent to the browser.",
  },
];

export default function SecurityPage() {
  return (
    <main id="main-content" className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <a href="/" className="text-xs text-white/60 underline">
        ← Back to the Living Land
      </a>
      <h1 className="mt-4 font-display text-4xl font-bold text-white">Security</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/70">
        ClimateOS handles farm, financial and location data, so security is built into
        the architecture rather than added at the edge. This page summarises the
        controls in the current release.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {CONTROLS.map((control) => (
          <section
            key={control.title}
            className="rounded-2xl border border-white/15 bg-white/5 p-5"
          >
            <h2 className="font-display text-xl font-bold text-white">{control.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-white/75">{control.body}</p>
          </section>
        ))}
      </div>

      <section className="mt-8 rounded-2xl border border-[#FFD58A]/30 bg-[#FFD58A]/10 p-5">
        <h2 className="font-display text-xl font-bold text-white">Report a vulnerability</h2>
        <p className="mt-2 text-sm leading-relaxed text-white/80">
          Email security@climateos.africa with steps to reproduce and any proof of
          concept. Please do not access other tenants’ data, disrupt the service, or
          publish details before we have had a reasonable chance to fix the issue. We
          aim to acknowledge reports within two working days.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="font-display text-2xl font-bold text-white">Operational notes</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-white/80">
          <li>Production secrets must be unique per environment and rotated on a schedule.</li>
          <li>Database backups should be encrypted and restore-tested.</li>
          <li>Dependencies should be scanned in CI and patched promptly.</li>
          <li>Incident response, breach notification and penetration testing are reviewed with legal and engineering leads.</li>
        </ul>
      </section>

      <p className="mt-8 text-xs text-white/50">
        See also the <a href="/privacy" className="underline">Privacy Policy</a> and{" "}
        <a href="/terms" className="underline">Terms of Service</a>.
      </p>
    </main>
  );
}
