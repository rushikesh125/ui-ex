"use client";
import { motion } from "framer-motion";
import { Layers, Zap, Shield, Globe, BarChart3, Users } from "lucide-react";

const BentoCard = ({ title, desc, icon: Icon, className, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ y: -5 }}
    className={`group relative p-6 bg-white border border-slate-100 rounded-3xl shadow-soft overflow-hidden flex flex-col justify-between ${className}`}
  >
    {/* Subtle background glow */}
    <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-slate-50 blur-3xl opacity-50 group-hover:bg-blue-50 transition-colors duration-500" />

    <div className="relative z-10">
      <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
        <Icon className="w-6 h-6 text-slate-700" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-semibold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  </motion.div>
);

// Story SVG with animated path
const StoryLine = () => (
  <div className="w-full h-full flex items-center justify-center">
    <svg width="200" height="100" viewBox="0 0 200 100" className="opacity-50">
      <motion.path
        d="M 10 50 Q 100 10 190 50"
        fill="transparent"
        stroke="#cbd5e1"
        strokeWidth="2"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      />
      <motion.circle
        cx="10"
        cy="50"
        r="4"
        fill="#3b82f6"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: 0.2 }}
      />
      <motion.circle
        cx="190"
        cy="50"
        r="4"
        fill="#3b82f6"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{ delay: 1.8 }}
      />
    </svg>
  </div>
);

export default function Features() {
  return (
    <section className="px-4 max-w-6xl mx-auto mt-10 mb-20" id="features">
      <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-4 h-auto md:h-[600px]">
        {/* Large Card (Left) */}
        <BentoCard
          title="Unified Workflow"
          desc="Connect your tools in one calm, organized space. No clutter, just focus."
          icon={Layers}
          className="md:col-span-1 md:row-span-2 bg-slate-50"
          delay={0.1}
        />

        {/* Wide Cards (Top Right) */}
        <div className="md:col-span-2 md:row-span-1 grid grid-cols-1 md:grid-cols-2 gap-4">
          <BentoCard
            title="Real-time Sync"
            desc="Updates happen instantly across all devices."
            icon={Zap}
            delay={0.2}
          />
          <div className="relative bg-blue-600 text-white p-6 rounded-3xl overflow-hidden flex flex-col justify-center items-center shadow-soft">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIGJhc2VGcmVxdWVuY3k9Ii43NSIgc3RpdGNoVGlsZXM9InN0aXRjaCIgdHlwZT0iZnJhY3RhbE5vaXNlIi8+PGZlQ29sb3JNYXRyaXggdHlwZT0ic2F0dXJhdGUiIHZhbHVlcz0iMCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')] opacity-20" />
            <StoryLine />
            <p className="relative z-10 text-blue-100 text-sm mt-2">Visual Storytelling</p>
          </div>
        </div>

        {/* Small Cards (Bottom Right) */}
        <BentoCard
          title="Secure by Default"
          desc="Enterprise grade encryption built-in."
          icon={Shield}
          delay={0.3}
        />
        <BentoCard
          title="Global Edge"
          desc="Deployed to 35+ regions worldwide."
          icon={Globe}
          delay={0.4}
        />
      </div>
    </section>
  );
}
