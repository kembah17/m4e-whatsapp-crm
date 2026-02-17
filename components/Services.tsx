"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { fadeInUp } from "@/lib/animations";

const phases = [
  {
    num: "01",
    title: "Positioning & Pipeline Strategy",
    price: "₦1.1M",
    duration: "5-7 days",
    desc: "We research your market, define your ideal customer, analyze competitors, and build a revenue strategy that tells you exactly where to focus.",
    deliverables: ["Revenue Strategy Brief", "ICP Profile", "Competitive Analysis", "Channel Recommendation"],
    color: "#3B82F6",
  },
  {
    num: "02",
    title: "Authority & Conversion Assets",
    price: "₦2.5M",
    duration: "2-3 weeks",
    desc: "We build your messaging framework, design a conversion-optimized website, set up analytics, and create the assets that turn visitors into leads.",
    deliverables: ["Messaging Framework", "Conversion Website", "Lead Capture System", "Analytics Setup"],
    color: "#F59E0B",
  },
  {
    num: "03",
    title: "Pipeline Activation",
    price: "₦3.8M",
    duration: "4-6 weeks",
    desc: "We launch targeted campaigns on your chosen channels and start filling your pipeline with qualified leads who are ready to buy.",
    deliverables: ["Campaign Launch", "Content Calendar", "LinkedIn Outreach", "Lead Nurture Sequence"],
    color: "#10B981",
  },
  {
    num: "04",
    title: "Optimize & Scale",
    price: "₦2.8M/mo",
    duration: "Ongoing",
    desc: "Monthly optimization of everything working. Kill what isn't. Scale what is. Transparent reporting tied to revenue, not vanity metrics.",
    deliverables: ["Monthly Performance Report", "A/B Testing", "Pipeline Optimization", "Revenue Attribution"],
    color: "#8B5CF6",
  },
];

export default function Services() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeInUp} className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-[#3B82F6] uppercase tracking-wider">
            Our Process
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#0F172A] mt-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Four Phases to Revenue
          </h2>
          <p className="text-xl text-[#64748B] mt-4 max-w-2xl mx-auto">
            Each phase delivers standalone value. Pay as you go. See results before you commit further.
          </p>
        </motion.div>

        <div className="space-y-8">
          {phases.map((phase, i) => (
            <motion.div
              key={i} initial="hidden" whileInView="visible"
              viewport={{ once: true }} variants={fadeInUp}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 md:p-10 border border-[#E2E8F0] hover:shadow-xl transition-all duration-300 group"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-6">
                <div
                  className="text-5xl font-bold opacity-20 group-hover:opacity-40 transition-opacity"
                  style={{ color: phase.color, fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {phase.num}
                </div>
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                    <h3 className="text-2xl font-bold text-[#0F172A]">{phase.title}</h3>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 rounded-full text-sm font-semibold text-white" style={{ backgroundColor: phase.color }}>
                        {phase.price}
                      </span>
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-[#F1F5F9] text-[#64748B]">
                        {phase.duration}
                      </span>
                    </div>
                  </div>
                  <p className="text-[#64748B] text-lg mb-4">{phase.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {phase.deliverables.map((d, j) => (
                      <span key={j} className="px-3 py-1 rounded-lg text-sm bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]">
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial="hidden" whileInView="visible" viewport={{ once: true }}
          variants={fadeInUp} className="text-center mt-12"
        >
          <Link href="/contact" className="inline-block px-8 py-4 rounded-lg text-lg font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#D97706] transition-colors shadow-lg shadow-[#F59E0B]/25">
            Start with Phase 1
          </Link>
          <p className="text-sm text-[#94A3B8] mt-3">
            Or ask about our Unicorn model: zero upfront, we take a % of revenue generated
          </p>
        </motion.div>
      </div>
    </section>
  );
}
