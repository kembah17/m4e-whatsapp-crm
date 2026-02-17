'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { fadeInUp, fadeIn } from '@/lib/animations';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background gradient */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(ellipse 80% 50% at 50% -20%, #0F172A22, transparent),
            radial-gradient(ellipse 60% 40% at 80% 50%, #F59E0B15, transparent),
            #FFFFFF
          `,
        }}
      />

      {/* Animated shapes */}
      <motion.div
        className="absolute top-20 right-10 w-72 h-72 rounded-full opacity-10 -z-10 bg-[#0F172A]"
        animate={{ scale: [1, 1.2, 1], x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-20 left-10 w-96 h-96 rounded-full opacity-5 -z-10 bg-[#F59E0B]"
        animate={{ scale: [1, 1.1, 1], x: [0, -20, 0], y: [0, 30, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div initial="hidden" animate="visible" variants={fadeIn} className="mb-6">
            <span className="inline-block px-4 py-2 rounded-full text-sm font-medium bg-[#0F172A]/10 text-[#0F172A]">
              AI-Powered Marketing Systems for Nigerian Businesses
            </span>
          </motion.div>

          <motion.h1
            initial="hidden" animate="visible" variants={fadeInUp}
            className="text-5xl md:text-7xl font-bold leading-tight mb-6 text-[#0F172A]"
            style={{ fontFamily: 'Space Grotesk, Inter, sans-serif' }}
          >
            We Make the People Who Need You,{' '}
            <span className="text-[#3B82F6]">Know You</span>
          </motion.h1>

          <motion.p
            initial="hidden" animate="visible" variants={fadeInUp}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl mb-10 max-w-2xl mx-auto text-[#64748B]"
          >
            Qualified leads in 60 days. Not impressions. Not likes. 
            Real pipeline that turns into revenue.
          </motion.p>

          <motion.div
            initial="hidden" animate="visible" variants={fadeInUp}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="px-8 py-4 rounded-lg text-lg font-semibold text-[#0F172A] bg-[#F59E0B] hover:bg-[#D97706] transition-colors shadow-lg shadow-[#F59E0B]/25"
            >
              Get Your Revenue Strategy &mdash; &#8358;1.1M
            </Link>
            <Link
              href="/services"
              className="px-8 py-4 rounded-lg text-lg font-semibold text-[#0F172A] border-2 border-[#E2E8F0] hover:border-[#3B82F6] transition-colors"
            >
              See How It Works
            </Link>
          </motion.div>

          <motion.p
            initial="hidden" animate="visible" variants={fadeIn}
            transition={{ delay: 0.4 }}
            className="mt-6 text-sm text-[#94A3B8]"
          >
            No lock-in contracts &bull; Pay per phase &bull; Results before commitment
          </motion.p>
        </div>
      </div>
    </section>
  );
}
