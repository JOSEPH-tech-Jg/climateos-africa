import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms governing use of ClimateOS Africa.",
};

export default function TermsPage() {
  return (
    <main id="main-content" className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <a href="/" className="text-xs text-white/60 underline">
        ← Back to the Living Land
      </a>
      <h1 className="mt-4 font-display text-4xl font-bold text-white">Terms of Service</h1>
      <p className="mt-2 text-sm text-white/60">Last updated: 6 December 2026</p>

      <div className="mt-8 space-y-8 text-sm leading-relaxed text-white/80">
        <section>
          <h2 className="font-display text-2xl font-bold text-white">1. Agreement</h2>
          <p className="mt-2">
            These terms govern your use of ClimateOS Africa. By creating an account or
            using the service, you agree to them. If you use the service for an
            organisation, you confirm you are authorised to bind it. If you do not
            agree, do not use the service.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">2. The service</h2>
          <p className="mt-2">
            ClimateOS provides climate, farm, finance, insurance, market, logistics,
            water, government, community and AI tools. Some features depend on
            third-party data and connectivity and may be delayed, incomplete or
            unavailable. Weather and AI output is decision support, not a guarantee.
            Always use your own judgement and local advice before planting, selling,
            borrowing, insuring or treating livestock.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">3. Accounts</h2>
          <p className="mt-2">
            You must provide accurate information, keep your password secure, and tell
            us promptly about unauthorised access. You are responsible for activity
            under your account. We may suspend or close accounts that breach these
            terms, create risk, or are required to be restricted by law. Operator
            accounts are provisioned by your organisation and may be removed when your
            role changes.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">4. Acceptable use</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>Do not break the law, infringe rights, or upload malicious code.</li>
            <li>Do not attempt to access another tenant’s data or bypass access controls.</li>
            <li>Do not scrape, overload, reverse engineer or resell the service without permission.</li>
            <li>Do not enter data you are not entitled to share.</li>
            <li>Do not use the service to make automated high-impact decisions without human review.</li>
          </ul>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">5. Your content</h2>
          <p className="mt-2">
            You retain ownership of the data you enter. You grant us a limited licence
            to host, process and display it to operate and improve the service, and to
            create aggregated, de-identified insights. You are responsible for having
            the rights and consents needed to share farmer or third-party data.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">6. Third-party services</h2>
          <p className="mt-2">
            Payments, SMS, weather, AI and financial products may be provided by third
            parties under their own terms. We are not responsible for their acts or
            omissions, but we choose providers with care and require appropriate
            safeguards.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">7. Fees</h2>
          <p className="mt-2">
            Some features are free and others may be paid. Paid terms, taxes and refunds
            are set out in the applicable order or plan. We may change prices with
            reasonable notice. Unpaid amounts may lead to suspension.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">8. Disclaimers and liability</h2>
          <p className="mt-2">
            To the maximum extent permitted by law, the service is provided “as is” and
            we disclaim implied warranties. We are not liable for indirect or
            consequential loss, loss of profit, crop loss, or decisions made in reliance
            on weather, AI or market information. Where liability cannot be excluded,
            our aggregate liability is limited to the fees you paid in the twelve months
            before the claim. Nothing in these terms limits rights that cannot be limited
            by law.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">9. Termination</h2>
          <p className="mt-2">
            You may stop using the service at any time. We may suspend or terminate for
            breach, risk or legal requirement. On termination, your right to use the
            service ends. We will make data available for export for a reasonable period
            where required, then delete it under our retention policy.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">10. Governing law</h2>
          <p className="mt-2">
            These terms are governed by the laws of Kenya. Courts in Nairobi have
            exclusive jurisdiction, unless mandatory law in your country gives you a
            different forum. We encourage you to contact us first so we can resolve
            concerns informally.
          </p>
        </section>

        <section>
          <h2 className="font-display text-2xl font-bold text-white">11. Contact</h2>
          <p className="mt-2">
            Questions about these terms: legal@climateos.africa. Privacy questions:
            privacy@climateos.africa. See also our{" "}
            <a href="/privacy" className="text-[#FFE2A8] underline">Privacy Policy</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
