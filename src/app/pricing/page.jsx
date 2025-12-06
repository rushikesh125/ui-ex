"use client";
import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <div className="min-h-screen pt-32 pb-20 px-6">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <h1 className="text-4xl font-bold text-slate-900 mb-6">Simple, transparent pricing</h1>
        
        {/* The Toggle Switch */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <span className={`text-sm ${!isAnnual ? 'text-slate-900 font-semibold' : 'text-slate-500'}`}>Monthly</span>
          <button 
            onClick={() => setIsAnnual(!isAnnual)}
            className="w-14 h-8 bg-slate-200 rounded-full p-1 transition-colors duration-300 relative"
          >
            <motion.div 
              layout 
              className="w-6 h-6 bg-white rounded-full shadow-md"
              animate={{ x: isAnnual ? 24 : 0 }}
            />
          </button>
          <span className={`text-sm ${isAnnual ? 'text-slate-900 font-semibold' : 'text-slate-500'}`}>
            Yearly <span className="text-blue-600 text-xs font-bold bg-blue-50 px-2 py-1 rounded-full ml-1">-20%</span>
          </span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Free Tier */}
        <div className="p-8 bg-white border border-slate-100 rounded-3xl">
          <h3 className="text-lg font-medium text-slate-900">Starter</h3>
          <p className="text-4xl font-bold text-slate-900 mt-4">$0</p>
          <p className="text-slate-500 text-sm mt-2">Forever free for individuals.</p>
          <button className="w-full mt-8 py-3 px-4 border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors">
            Get Started
          </button>
          <ul className="mt-8 space-y-4 text-sm text-slate-600">
            <li className="flex gap-3"><Check size={16} className="text-blue-500" /> 5 Projects</li>
            <li className="flex gap-3"><Check size={16} className="text-blue-500" /> 500MB Storage</li>
            <li className="flex gap-3"><X size={16} className="text-slate-300" /> No Analytics</li>
          </ul>
        </div>

        {/* Pro Tier (Highlighted) */}
        <div className="relative p-8 bg-slate-900 text-white rounded-3xl shadow-xl ring-4 ring-blue-500/20">
          <div className="absolute top-0 right-0 bg-blue-500 text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-2xl">POPULAR</div>
          <h3 className="text-lg font-medium text-slate-100">Pro</h3>
          <div className="flex items-baseline gap-1 mt-4">
            <p className="text-4xl font-bold text-white">${isAnnual ? '12' : '15'}</p>
            <span className="text-slate-400 text-sm">/mo</span>
          </div>
          <p className="text-blue-200 text-sm mt-2">For growing teams.</p>
          <button className="w-full mt-8 py-3 px-4 bg-blue-600 rounded-xl text-white font-medium hover:bg-blue-500 transition-colors">
            Start Free Trial
          </button>
          <ul className="mt-8 space-y-4 text-sm text-slate-300">
            <li className="flex gap-3"><Check size={16} className="text-blue-400" /> Unlimited Projects</li>
            <li className="flex gap-3"><Check size={16} className="text-blue-400" /> 100GB Storage</li>
            <li className="flex gap-3"><Check size={16} className="text-blue-400" /> Advanced Analytics</li>
          </ul>
        </div>

        {/* Enterprise Tier */}
        <div className="p-8 bg-white border border-slate-100 rounded-3xl">
          <h3 className="text-lg font-medium text-slate-900">Business</h3>
          <div className="flex items-baseline gap-1 mt-4">
            <p className="text-4xl font-bold text-slate-900">${isAnnual ? '49' : '59'}</p>
            <span className="text-slate-500 text-sm">/mo</span>
          </div>
          <p className="text-slate-500 text-sm mt-2">For large organizations.</p>
          <button className="w-full mt-8 py-3 px-4 border border-slate-200 rounded-xl text-slate-600 font-medium hover:bg-slate-50 transition-colors">
            Contact Sales
          </button>
          <ul className="mt-8 space-y-4 text-sm text-slate-600">
            <li className="flex gap-3"><Check size={16} className="text-blue-500" /> Everything in Pro</li>
            <li className="flex gap-3"><Check size={16} className="text-blue-500" /> SSO & Security</li>
            <li className="flex gap-3"><Check size={16} className="text-blue-500" /> Dedicated Support</li>
          </ul>
        </div>
      </div>
    </div>
  );
}