"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { fadeInUp } from "@/lib/animations";

export default function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-[#0F172A] to-[#1E40AF] relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#F59E0B] rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#3B82F6] rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeInUp} className="max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Your Customers Are Searching.
            <br />
            <span className="text-[#F59E0B]">Let Them Find You.</span>
          </h2>
          <p className="text-xl text-[#CBD5E1] mb-10">
            Start with a ₦1.1M strategy session. Get a complete revenue roadmap in 5-7 days.
            No lock-in. No risk. Just clarity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact" className="px-8 py-4 rounded-lg text-lg font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#D97706] transition-colors shadow-lg shadow-[#F59E0B]/25">
              Book Your Strategy Session
            </Link>
            <Link href="/services" className="px-8 py-4 rounded-lg text-lg font-semibold text-white border-2 border-white/30 hover:border-white/60 transition-colors">
              See Our Process
            </Link>
          </div>
          <p className="text-sm text-[#94A3B8] mt-6">
            Or ask about the Unicorn model: ₦0 upfront, we earn a % of revenue we generate
          </p>
        </motion.div>
      </div>
    </section>
  );
}
