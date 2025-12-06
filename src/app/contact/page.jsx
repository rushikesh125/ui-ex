"use client";
import React, { useState } from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        
        {/* Left Side: Info */}
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-6">Get in touch</h1>
          <p className="text-slate-600 text-lg mb-10">
            Have questions about Lumina? We're here to help. Our team usually responds within 2 hours.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-center gap-4 text-slate-600">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-blue-600">
                <Mail size={20} />
              </div>
              <span>support@lumina.com</span>
            </div>
            <div className="flex items-center gap-4 text-slate-600">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-blue-600">
                <MapPin size={20} />
              </div>
              <span>123 Innovation Dr, San Francisco</span>
            </div>
            <div className="flex items-center gap-4 text-slate-600">
              <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-blue-600">
                <Phone size={20} />
              </div>
              <span>+1 (555) 000-0000</span>
            </div>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">First Name</label>
                  <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Jane" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-700">Last Name</label>
                  <input type="text" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="Doe" required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Email</label>
                <input type="email" className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all" placeholder="jane@company.com" required />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Message</label>
                <textarea className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all h-32" placeholder="How can we help?" required></textarea>
              </div>

              <button type="submit" className="w-full bg-slate-900 text-white py-3 rounded-xl font-medium hover:bg-slate-800 transition-all active:scale-95">
                Send Message
              </button>
            </form>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-10">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                <Check size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Message Sent!</h3>
              <p className="text-slate-500 mt-2">We'll get back to you shortly.</p>
              <button onClick={() => setSubmitted(false)} className="mt-6 text-blue-600 font-medium hover:underline">
                Send another
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}