import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How ClimateOS Africa collects, uses, stores and protects farmer and operator data.",
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <a href="/" className="text-xs text-white/60 underline">
        ← Back to the Living Land
      </a>
      <h1 className="mt-4 font-display text-4xl font-bold text-white">Privacy Policy</h1>
      <p className="mt-2 text-sm text-white/60">Last updated: 6 December 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-white/80">
        <section>
          <h2 className="font-display text-2xl font-bold text-white">Who we are</h2>
          <p className="mt-2">
            ClimateOS Africa (“ClimateOS”, “we”) provides a climate-resilience and
            agricultural operating system for farmers, cooperatives, counties,
            lenders, insurers and development partners. This policy explains how we
            handle personal data. Our registered entity details and Data Protection
            Officer contact are available on request at privacy@climateos.africa.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">Data we collect</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Account data: name, email, phone number, password hash, language and role.</li>
            <li>Farm data: county, crop, farm size, livestock records and market listings you enter.</li>
            <li>Location data you choose to share, used for county-level weather and advisories.</li>
            <li>Usage data: pages viewed and actions taken, only when you accept analytics.</li>
            <li>Communications: contact messages, demo requests and support correspondence.</li>
            <li>Transaction metadata for loans, insurance, payments and carbon projects.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">How we use data</h2>
          <p className="mt-2">
            We use data to provide weather alerts and crop advice, operate farm and
            financial records, process requests, secure accounts, prevent fraud,
            improve the service and meet legal obligations. We do not sell personal
            data. We only send marketing messages where you have opted in, and you
            can opt out at any time.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">Legal bases</h2>
          <p className="mt-2">
            Depending on your location, we rely on your consent, the performance of
            our contract with you, our legitimate interests in operating and securing
            the service, and compliance with legal obligations. Where we rely on
            consent, you may withdraw it at any time. This includes the analytics
            choice shown on your first visit.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">Sharing</h2>
          <p className="mt-2">
            We share data with service providers that host infrastructure, send SMS
            or email, process payments and provide AI or weather services. They act on
            our instructions under contract. We may also share aggregated, de-identified
            insights with counties and partners. We disclose personal data to
            authorities only where required by law. A current list of subprocessors is
            available on request.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">Retention</h2>
          <p className="mt-2">
            We keep account and farm records for as long as your account is active and
            for the period needed to meet legal, tax, audit and dispute-resolution
            obligations. Analytics events are kept for up to 24 months. Offline
            changes queued on your device are removed after they sync.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">Your rights</h2>
          <p className="mt-2">
            Subject to applicable law, including the Kenya Data Protection Act 2019
            and the GDPR where it applies, you may request access, correction,
            deletion, restriction, portability or objection, and you may withdraw
            consent. Contact privacy@climateos.africa. We respond within the period
            required by law. You may also complain to your local data protection
            authority, such as the Office of the Data Protection Commissioner in Kenya.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">Security</h2>
          <p className="mt-2">
            We use encrypted transport, hashed passwords, optional multi-factor
            authentication, role-based access, tenant isolation and audit logging.
            No system is completely secure; report a concern to security@climateos.africa.
            See our <a href="/security" className="text-[#FFE2A8] underline">security page</a>.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">Children</h2>
          <p className="mt-2">
            The service is intended for adults managing farms, enterprises or public
            programmes. We do not knowingly collect data from children. Contact us if
            you believe a child has created an account.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">Changes and contact</h2>
          <p className="mt-2">
            We may update this policy and will post the new date here. Questions:
            privacy@climateos.africa. Postal and registered-entity details are
            provided in the service agreement and on request.
          </p>
        </section>
      </div>
    </main>
  );
}
