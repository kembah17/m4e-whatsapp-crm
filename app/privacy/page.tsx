import { Metadata } from "next/types";

export const metadata: Metadata = {
  title: "Privacy Policy | Marketing4Effect",
  description:
    "Privacy Policy for Marketing4Effect and the Business Growth Engine (BGE) platform. Learn how we collect, use, and protect your data.",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen bg-[#0a0a23] text-gray-200">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-white mb-2 font-serif">
          Privacy Policy
        </h1>
        <p className="text-[#c9a84c] mb-8">Last updated: August 17, 2026</p>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              1. Who We Are
            </h2>
            <p>
              Marketing4Effect (&ldquo;M4E,&rdquo; &ldquo;we,&rdquo;
              &ldquo;us,&rdquo; or &ldquo;our&rdquo;) is a digital marketing
              agency registered in Nigeria. We operate the Business Growth
              Engine (&ldquo;BGE&rdquo;), a customer relationship management
              platform that integrates with WhatsApp Business API, email, and
              SMS to help businesses communicate with their customers.
            </p>
            <p className="mt-2">
              <strong className="text-white">Contact:</strong>{" "}
              <a
                href="mailto:hello@marketing4effect.com"
                className="text-[#c9a84c] hover:underline"
              >
                hello@marketing4effect.com
              </a>
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              2. Data We Collect
            </h2>
            <p>We collect and process the following categories of data:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                <strong className="text-white">Account Information:</strong>{" "}
                Name, email address, phone number, business name, and business
                category provided during registration.
              </li>
              <li>
                <strong className="text-white">Customer Contact Data:</strong>{" "}
                Phone numbers, names, and other contact details of your
                customers that you import or that are collected through WhatsApp
                conversations.
              </li>
              <li>
                <strong className="text-white">Message Content:</strong>{" "}
                WhatsApp messages, email content, and SMS messages sent and
                received through the BGE platform.
              </li>
              <li>
                <strong className="text-white">Usage Data:</strong> Login
                timestamps, feature usage, campaign performance metrics, and
                platform interaction data.
              </li>
              <li>
                <strong className="text-white">Payment Information:</strong>{" "}
                Transaction records and invoice data. We do not store credit
                card numbers directly.
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              3. How We Use Your Data
            </h2>
            <p>We use collected data to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                Provide and operate the BGE platform and its features
              </li>
              <li>
                Send and receive WhatsApp messages on your behalf via the
                WhatsApp Business API
              </li>
              <li>
                Process and deliver email and SMS campaigns
              </li>
              <li>
                Generate analytics, reports, and business insights
              </li>
              <li>
                Manage customer segments, automations, and deal pipelines
              </li>
              <li>
                Provide customer support and platform notifications
              </li>
              <li>
                Comply with legal obligations and enforce our terms of service
              </li>
            </ul>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              4. WhatsApp Business API &amp; Meta Integration
            </h2>
            <p>
              The BGE integrates with the WhatsApp Business API provided by
              Meta Platforms, Inc. When you use our WhatsApp features:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                Messages are transmitted through Meta&apos;s infrastructure in
                accordance with Meta&apos;s{" "}
                <a
                  href="https://www.whatsapp.com/legal/business-policy"
                  className="text-[#c9a84c] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Business Policy
                </a>
                .
              </li>
              <li>
                We store message content securely to provide conversation
                history, analytics, and automation features.
              </li>
              <li>
                We do not sell, share, or use WhatsApp message data for
                advertising purposes.
              </li>
              <li>
                Message templates are submitted to Meta for approval before use
                in outbound campaigns.
              </li>
              <li>
                End-user opt-out requests (&ldquo;STOP&rdquo;) are honoured
                immediately and automatically.
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              5. Data Storage &amp; Security
            </h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Data is stored on{" "}
                <strong className="text-white">Supabase</strong> (PostgreSQL)
                with row-level security (RLS) policies ensuring account
                isolation.
              </li>
              <li>
                The platform is hosted on{" "}
                <strong className="text-white">Vercel</strong> with HTTPS
                encryption in transit.
              </li>
              <li>
                Sensitive fields (API keys, tokens) are encrypted at rest using
                AES-256 encryption.
              </li>
              <li>
                Access is protected by authentication with session management
                and automatic timeout.
              </li>
              <li>
                We implement role-based access control (RBAC) to limit data
                access to authorised personnel.
              </li>
            </ul>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              6. Third-Party Services
            </h2>
            <p>
              We use the following third-party services that may process your
              data:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                <strong className="text-white">Meta (WhatsApp Business API)</strong>{" "}
                &mdash; Message delivery and template management
              </li>
              <li>
                <strong className="text-white">Supabase</strong> &mdash;
                Database hosting and authentication
              </li>
              <li>
                <strong className="text-white">Vercel</strong> &mdash;
                Application hosting and deployment
              </li>
              <li>
                <strong className="text-white">Brevo</strong> &mdash; Email
                delivery services
              </li>
            </ul>
            <p className="mt-2">
              Each third-party service operates under its own privacy policy.
              We only share the minimum data necessary for each service to
              function.
            </p>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              7. Your Rights (NDPR Compliance)
            </h2>
            <p>
              Under the Nigeria Data Protection Regulation (NDPR) and the
              Nigeria Data Protection Act 2023, you have the right to:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                <strong className="text-white">Access</strong> &mdash; Request
                a copy of your personal data we hold
              </li>
              <li>
                <strong className="text-white">Rectification</strong> &mdash;
                Request correction of inaccurate data
              </li>
              <li>
                <strong className="text-white">Deletion</strong> &mdash;
                Request deletion of your personal data
              </li>
              <li>
                <strong className="text-white">Data Portability</strong>{" "}
                &mdash; Request your data in a machine-readable format
              </li>
              <li>
                <strong className="text-white">Objection</strong> &mdash;
                Object to processing of your data for specific purposes
              </li>
              <li>
                <strong className="text-white">Withdraw Consent</strong>{" "}
                &mdash; Withdraw previously given consent at any time
              </li>
            </ul>
            <p className="mt-2">
              To exercise any of these rights, contact us at{" "}
              <a
                href="mailto:hello@marketing4effect.com"
                className="text-[#c9a84c] hover:underline"
              >
                hello@marketing4effect.com
              </a>
              . We will respond within 30 days.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              8. Data Retention
            </h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                Account data is retained for the duration of your subscription
                and for 90 days after account closure.
              </li>
              <li>
                Message data is retained for 12 months, after which it is
                archived or deleted based on your account settings.
              </li>
              <li>
                Analytics and aggregated data may be retained indefinitely in
                anonymised form.
              </li>
              <li>
                You may request earlier deletion by contacting us.
              </li>
            </ul>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              9. Cookies &amp; Tracking
            </h2>
            <p>
              The BGE platform uses essential cookies for authentication and
              session management. We do not use third-party advertising
              cookies. Analytics cookies may be used to improve platform
              performance and are anonymised.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              10. Children&apos;s Privacy
            </h2>
            <p>
              The BGE platform is designed for business use and is not intended
              for individuals under the age of 18. We do not knowingly collect
              personal data from children.
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              11. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy from time to time. Changes will
              be posted on this page with an updated &ldquo;Last updated&rdquo;
              date. Continued use of the platform after changes constitutes
              acceptance of the updated policy.
            </p>
          </section>

          {/* Section 12 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              12. Contact Us
            </h2>
            <p>
              If you have questions about this Privacy Policy or our data
              practices, contact us at:
            </p>
            <div className="mt-2 bg-[#12123a] rounded-lg p-4">
              <p>
                <strong className="text-white">Marketing4Effect</strong>
              </p>
              <p>
                Email:{" "}
                <a
                  href="mailto:hello@marketing4effect.com"
                  className="text-[#c9a84c] hover:underline"
                >
                  hello@marketing4effect.com
                </a>
              </p>
              <p>
                Website:{" "}
                <a
                  href="https://marketing4effect.vercel.app"
                  className="text-[#c9a84c] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  marketing4effect.vercel.app
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
