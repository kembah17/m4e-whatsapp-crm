"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

const stats = [
  { value: "60", unit: "days", label: "Average time to first qualified lead" },
  { value: "4x", unit: "", label: "Average ROI within 6 months" },
  { value: "0", unit: "₦", label: "Upfront cost with Unicorn model" },
  { value: "100", unit: "%", label: "Clients own all deliverables" },
];

const proofPoints = [
  {
    quote: "Most agencies gave us reports full of impressions. These guys gave us a phone that actually rings.",
    author: "Your Name Here",
    role: "Be Our First Success Story",
  },
  {
    quote: "The phased approach meant we could validate before committing. Phase 1 alone was worth more than our last agency.",
    author: "Your Name Here",
    role: "Be Our First Success Story",
  },
  {
    quote: "Finally, an agency that understands how Nigerian businesses actually buy. Not copy-pasted Silicon Valley tactics.",
    author: "Your Name Here",
    role: "Be Our First Success Story",
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#0F172A]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
          {stats.map((s, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible"
              viewport={{ once: true }} variants={fadeInUp}
              transition={{ delay: i * 0.1 }} className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold text-[#F59E0B]" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
                {s.value}<span className="text-2xl">{s.unit}</span>
              </div>
              <p className="text-[#94A3B8] mt-2 text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeInUp} className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Results We're Building Toward
          </h2>
          <p className="text-[#94A3B8] mt-3">
            We're new and transparent about it. Here's what our system is designed to deliver.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {proofPoints.map((p, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible"
              viewport={{ once: true }} variants={fadeInUp}
              transition={{ delay: i * 0.15 }}
              className="bg-[#1E293B] rounded-2xl p-8 border border-[#334155]"
            >
              <p className="text-[#CBD5E1] text-lg italic mb-6">&ldquo;{p.quote}&rdquo;</p>
              <div>
                <p className="text-white font-semibold">{p.author}</p>
                <p className="text-[#64748B] text-sm">{p.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
