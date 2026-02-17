"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { fadeInUp } from "@/lib/animations";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={fadeInUp} className="text-center mb-12"
          >
            <span className="text-sm font-semibold text-[#3B82F6] uppercase tracking-wider">
              Get Started
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              Ready to Fill Your Pipeline?
            </h2>
            <p className="text-xl text-[#64748B] mt-4">
              Tell us about your business. We will respond within 24 hours with a custom assessment.
            </p>
          </motion.div>

          {submitted ? (
            <motion.div initial="hidden" animate="visible" variants={fadeInUp}
              className="bg-white rounded-2xl p-12 border border-[#E2E8F0] text-center"
            >
              <span className="text-6xl block mb-4">✅</span>
              <h3 className="text-2xl font-bold text-[#0F172A] mb-3">Message Received!</h3>
              <p className="text-[#64748B]">We will review your details and respond within 24 hours with a custom assessment.</p>
            </motion.div>
          ) : (
            <motion.form initial="hidden" whileInView="visible" viewport={{ once: true }}
              variants={fadeInUp} onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-8 md:p-12 border border-[#E2E8F0] shadow-sm"
            >
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label className="block text-sm font-medium text-[#1E293B] mb-2">Full Name *</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-lg border border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all" placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1E293B] mb-2">Company Name *</label>
                  <input type="text" required className="w-full px-4 py-3 rounded-lg border border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all" placeholder="Your company" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1E293B] mb-2">Email *</label>
                  <input type="email" required className="w-full px-4 py-3 rounded-lg border border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all" placeholder="you@company.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1E293B] mb-2">Phone / WhatsApp</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all" placeholder="+234..." />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-[#1E293B] mb-2">What does your business do? *</label>
                <input type="text" required className="w-full px-4 py-3 rounded-lg border border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all" placeholder="e.g. We sell industrial equipment to manufacturers" />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Biggest marketing challenge right now?</label>
                <select className="w-full px-4 py-3 rounded-lg border border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all">
                  <option value="">Select one...</option>
                  <option value="leads">Not enough leads</option>
                  <option value="visibility">Low online visibility</option>
                  <option value="website">Website not converting</option>
                  <option value="brand">Weak brand presence</option>
                  <option value="strategy">No clear marketing strategy</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Estimated monthly revenue range</label>
                <select className="w-full px-4 py-3 rounded-lg border border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all">
                  <option value="">Select range...</option>
                  <option value="under-10m">Under ₦10M</option>
                  <option value="10-50m">₦10M - ₦50M</option>
                  <option value="50-200m">₦50M - ₦200M</option>
                  <option value="200m-plus">₦200M+</option>
                </select>
              </div>

              <div className="mb-8">
                <label className="block text-sm font-medium text-[#1E293B] mb-2">Anything else we should know?</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-[#E2E8F0] focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20 outline-none transition-all resize-none" placeholder="Tell us about your goals, timeline, or any specific needs..." />
              </div>

              <button type="submit" className="w-full px-8 py-4 rounded-lg text-lg font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#D97706] transition-colors shadow-lg shadow-[#F59E0B]/25">
                Get Your Free Assessment
              </button>
              <p className="text-center text-sm text-[#94A3B8] mt-4">
                No spam. No obligation. Just a clear assessment of how we can help.
              </p>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}
