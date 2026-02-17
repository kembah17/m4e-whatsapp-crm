import Contact from '@/components/Contact';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us | Get Your Revenue Strategy',
  description: 'Tell us about your business and get a custom assessment within 24 hours. Start with Phase 1. No lock-in, no risk.',
};

export default function ContactPage() {
  return (
    <>
      <section className="pt-32 pb-8 bg-gradient-to-b from-[#F8FAFC] to-white">
        <div className="container mx-auto px-6 text-center">
          <span className="text-sm font-semibold text-[#3B82F6] uppercase tracking-wider">
            Let Us Talk
          </span>
          <h1
            className="text-4xl md:text-6xl font-bold text-[#0F172A] mt-3 mb-6"
            style={{ fontFamily: "Space Grotesk, sans-serif" }}
          >
            Ready to Fill Your Pipeline?
          </h1>
          <p className="text-xl text-[#64748B] max-w-2xl mx-auto">
            Fill out the form below. We will respond within 24 hours with a
            custom assessment of how we can help your business grow.
          </p>
        </div>
      </section>
      <Contact />

      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-center">
            <div className="p-6">
              <div className="text-3xl mb-3">📧</div>
              <h3 className="font-semibold text-[#0F172A] mb-1">Email</h3>
              <p className="text-[#64748B]">hello@agency.com</p>
            </div>
            <div className="p-6">
              <div className="text-3xl mb-3">📱</div>
              <h3 className="font-semibold text-[#0F172A] mb-1">WhatsApp</h3>
              <p className="text-[#64748B]">+234 XXX XXX XXXX</p>
            </div>
            <div className="p-6">
              <div className="text-3xl mb-3">📍</div>
              <h3 className="font-semibold text-[#0F172A] mb-1">Location</h3>
              <p className="text-[#64748B]">Lagos, Nigeria</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
