"use client";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="pt-40 pb-20 px-6 max-w-5xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Badge */}
        <span className="inline-block py-1 px-3 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs font-semibold tracking-wide mb-6">
          NEW STANDARD 2025
        </span>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tight mb-6 leading-[1.1]">
          Work smarter. <br />
          <span className="text-slate-400">Stay focused.</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          The calm workspace for teams. Manage projects, collaborate in real-time, 
          and ship faster—without the chaos.
        </p>

        {/* CTAs */}
        <div className="flex justify-center gap-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="bg-slate-900 text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-slate-800 transition-all shadow-soft"
          >
            Start Building <ArrowRight size={16} />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-8 py-4 rounded-full font-medium text-slate-600 hover:bg-slate-100 transition-all"
          >
            View Demo
          </motion.button>
        </div>

        {/* Social Proof */}
        <p className="mt-12 text-sm text-slate-500">
          Trusted by 50,000+ teams worldwide
        </p>
      </motion.div>
    </section>
  );
}
