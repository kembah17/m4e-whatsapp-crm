"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

const pillars = [
  {
    icon: "⚡",
    title: "AI-Powered Speed",
    desc: "What takes traditional agencies 3 months, we deliver in weeks. Deep research, conversion copy, and complete digital assets — built at machine speed, refined by human strategy.",
  },
  {
    icon: "💰",
    title: "Revenue-First Metrics",
    desc: "We track calls booked and deals closed. Not likes. Every metric ties directly to your bottom line — cost per lead, pipeline value, close rate.",
  },
  {
    icon: "🛡️",
    title: "Zero-Risk Phases",
    desc: "Start with ₦1.1M. See results. Then decide. Each phase delivers standalone value you own — whether you continue or not.",
  },
  {
    icon: "🇳🇬",
    title: "Built for Nigeria",
    desc: "We understand that relationships close deals here. That WhatsApp is a business tool. Our strategies are built on Nigerian buyer behavior, not copy-pasted Western playbooks.",
  },
  {
    icon: "🔍",
    title: "Total Transparency",
    desc: "No black boxes. You see everything — every step, every number, every decision. Progress reports, satisfaction surveys, and monthly reviews.",
  },
];

export default function Features() {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeInUp} className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-[#3B82F6] uppercase tracking-wider">
            Why Choose Us
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Marketing That Actually Works
          </h2>
          <p className="text-xl text-[#64748B] mt-4 max-w-2xl mx-auto">
            Five principles that separate us from every other agency in Nigeria
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <motion.div key={i} initial="hidden" whileInView="visible"
              viewport={{ once: true }} variants={fadeInUp}
              transition={{ delay: i * 0.1 }}
              className={`bg-white rounded-2xl p-8 shadow-sm border border-[#E2E8F0] hover:shadow-lg hover:border-[#3B82F6]/30 transition-all duration-300 ${i === 4 ? "md:col-span-2 lg:col-span-1" : ""}`}
            >
              <span className="text-4xl mb-4 block">{p.icon}</span>
              <h3 className="text-xl font-bold text-[#0F172A] mb-3">{p.title}</h3>
              <p className="text-[#64748B] leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
