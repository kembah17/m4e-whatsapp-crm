import { Metadata } from "next/types";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service for Marketing4Effect and the Business Growth Engine (BGE) platform. Read our terms governing the use of our services.",
};

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen bg-[#0a0a23] text-gray-200">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold text-white mb-2 font-serif">
          Terms of Service
        </h1>
        <p className="text-[#c9a84c] mb-8">Last updated: September 17, 2026</p>

        <div className="space-y-8 text-gray-300 leading-relaxed">
          {/* Section 1 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              1. Agreement to Terms
            </h2>
            <p>
              By accessing or using the services provided by Marketing4Effect
              (&ldquo;M4E,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or
              &ldquo;our&rdquo;), including the Business Growth Engine
              (&ldquo;BGE&rdquo;) platform, you agree to be bound by these Terms
              of Service (&ldquo;Terms&rdquo;). If you do not agree to these
              Terms, you may not access or use our services.
            </p>
            <p className="mt-2">
              These Terms apply to all visitors, users, and others who access or
              use our services, including the BGE platform at
              crm.marketing4effect.com and our marketing agency services.
            </p>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              2. Description of Services
            </h2>
            <p>
              Marketing4Effect provides digital marketing services and operates
              the Business Growth Engine (BGE), a customer relationship
              management platform that integrates with WhatsApp Business API,
              email, and SMS to help businesses communicate with their customers.
            </p>
            <p className="mt-2">Our services include but are not limited to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                WhatsApp Business API integration and messaging
              </li>
              <li>
                Customer relationship management and contact management
              </li>
              <li>
                Marketing campaign creation and management
              </li>
              <li>
                AI-powered chatbot and automated messaging
              </li>
              <li>
                Analytics, reporting, and business insights
              </li>
              <li>
                Digital marketing strategy and consulting
              </li>
            </ul>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              3. Account Registration
            </h2>
            <p>
              To use the BGE platform, you must create an account. You agree to:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                Provide accurate, current, and complete information during
                registration
              </li>
              <li>
                Maintain and promptly update your account information
              </li>
              <li>
                Maintain the security of your password and accept all risks of
                unauthorised access to your account
              </li>
              <li>
                Immediately notify us if you discover or suspect any security
                breaches related to your account
              </li>
            </ul>
            <p className="mt-2">
              You are responsible for all activities that occur under your
              account. We reserve the right to suspend or terminate accounts
              that violate these Terms.
            </p>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              4. Acceptable Use
            </h2>
            <p>You agree not to use our services to:</p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                Send unsolicited messages (spam) or violate anti-spam laws
              </li>
              <li>
                Violate any applicable laws, regulations, or third-party rights
              </li>
              <li>
                Send messages that are harassing, threatening, defamatory, or
                otherwise objectionable
              </li>
              <li>
                Attempt to gain unauthorised access to our systems or other
                users' accounts
              </li>
              <li>
                Use the platform for any illegal or fraudulent purpose
              </li>
              <li>
                Violate Meta'/WhatsApp Business policies, including the WhatsApp
                Business Messaging Policy and Commerce Policy
              </li>
              <li>
                Interfere with or disrupt the integrity or performance of our
                services
              </li>
            </ul>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              5. WhatsApp Business API Usage
            </h2>
            <p>
              Our platform integrates with the WhatsApp Business API provided by
              Meta Platforms, Inc. By using our WhatsApp messaging features, you
              additionally agree to:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                Comply with the{" "}
                <a
                  href="https://www.whatsapp.com/legal/business-policy/"
                  className="text-[#c9a84c] hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Business Messaging Policy
                </a>
              </li>
              <li>
                Obtain proper consent from recipients before sending messages
              </li>
              <li>
                Use approved message templates for business-initiated
                conversations
              </li>
              <li>
                Respect opt-out requests and maintain accurate opt-out records
              </li>
              <li>
                Not use WhatsApp messaging for prohibited content categories as
                defined by Meta
              </li>
            </ul>
            <p className="mt-2">
              We reserve the right to suspend your WhatsApp messaging
              capabilities if your usage violates Meta's policies or results in
              quality rating degradation.
            </p>
          </section>

          {/* Section 6 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              6. Fees and Payment
            </h2>
            <p>
              Certain features of our services may be subject to fees. You agree
              to pay all applicable fees as described in your service agreement
              or subscription plan. Fees are quoted in Nigerian Naira (NGN)
              unless otherwise specified.
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                Fees are billed in advance on a monthly or annual basis
              </li>
              <li>
                WhatsApp message fees charged by Meta are passed through at cost
                and billed separately
              </li>
              <li>
                Late payments may result in service suspension
              </li>
              <li>
                All fees are non-refundable unless otherwise stated in your
                service agreement
              </li>
            </ul>
          </section>

          {/* Section 7 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              7. Intellectual Property
            </h2>
            <p>
              The BGE platform, including its design, features, code, and
              content, is owned by Marketing4Effect and protected by intellectual
              property laws. You retain ownership of your data and content
              uploaded to the platform.
            </p>
            <p className="mt-2">
              You grant us a limited licence to use, store, and process your
              content solely for the purpose of providing our services to you.
              This licence terminates when you delete your content or close your
              account.
            </p>
          </section>

          {/* Section 8 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              8. Data Protection
            </h2>
            <p>
              We process personal data in accordance with our{" "}
              <a
                href="/privacy"
                className="text-[#c9a84c] hover:underline"
              >
                Privacy Policy
              </a>{" "}
              and applicable data protection laws, including the Nigeria Data
              Protection Regulation (NDPR) and, where applicable, the General
              Data Protection Regulation (GDPR).
            </p>
            <p className="mt-2">
              You are responsible for ensuring that your use of our services
              complies with applicable data protection laws, including obtaining
              necessary consents from your customers before processing their
              personal data through our platform.
            </p>
          </section>

          {/* Section 9 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              9. Service Availability and Modifications
            </h2>
            <p>
              We strive to maintain high availability of our services but do not
              guarantee uninterrupted access. We may:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                Modify, suspend, or discontinue any part of our services with
                reasonable notice
              </li>
              <li>
                Perform scheduled maintenance that may temporarily affect
                service availability
              </li>
              <li>
                Update features and functionality to improve the platform
              </li>
            </ul>
            <p className="mt-2">
              Third-party service availability (including WhatsApp Business API,
              email providers, and SMS gateways) is outside our direct control.
            </p>
          </section>

          {/* Section 10 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              10. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by applicable law,
              Marketing4Effect shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages, including but not
              limited to loss of profits, data, business opportunities, or
              goodwill, arising out of or in connection with your use of our
              services.
            </p>
            <p className="mt-2">
              Our total liability for any claims arising under these Terms shall
              not exceed the amount you paid to us in the twelve (12) months
              preceding the claim.
            </p>
          </section>

          {/* Section 11 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              11. Termination
            </h2>
            <p>
              Either party may terminate the service relationship at any time.
              Upon termination:
            </p>
            <ul className="list-disc pl-6 mt-2 space-y-1">
              <li>
                Your access to the BGE platform will be deactivated
              </li>
              <li>
                You may request export of your data within 30 days of
                termination
              </li>
              <li>
                We will delete your data in accordance with our Privacy Policy
                and data retention schedule
              </li>
              <li>
                Outstanding fees remain payable
              </li>
            </ul>
          </section>

          {/* Section 12 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              12. Governing Law
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with
              the laws of the Federal Republic of Nigeria. Any disputes arising
              from these Terms shall be subject to the exclusive jurisdiction of
              the courts of Nigeria.
            </p>
          </section>

          {/* Section 13 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              13. Changes to These Terms
            </h2>
            <p>
              We reserve the right to modify these Terms at any time. We will
              notify you of material changes by posting the updated Terms on our
              website and updating the &ldquo;Last updated&rdquo; date. Your
              continued use of our services after such changes constitutes
              acceptance of the modified Terms.
            </p>
          </section>

          {/* Section 14 */}
          <section>
            <h2 className="text-2xl font-semibold text-white mb-3">
              14. Contact Us
            </h2>
            <p>
              If you have any questions about these Terms of Service, please
              contact us:
            </p>
            <ul className="list-none mt-2 space-y-1">
              <li>
                <strong className="text-white">Email:</strong>{" "}
                <a
                  href="mailto:info@marketing4effect.com"
                  className="text-[#c9a84c] hover:underline"
                >
                  info@marketing4effect.com
                </a>
              </li>
              <li>
                <strong className="text-white">Website:</strong>{" "}
                <a
                  href="https://marketing4effect.com"
                  className="text-[#c9a84c] hover:underline"
                >
                  marketing4effect.com
                </a>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  );
}
