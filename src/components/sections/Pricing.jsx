"use client";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "0",
      desc: "For small teams",
      features: ["5 team members", "10 GB storage", "Basic analytics", "Email support"],
    },
    {
      name: "Pro",
      price: "29",
      desc: "For growing teams",
      features: [
        "Unlimited members",
        "100 GB storage",
        "Advanced analytics",
        "Priority support",
        "Custom workflows",
      ],
      popular: true,
    },
    {
      name: "Enterprise",
      price: "99",
      desc: "For large orgs",
      features: [
        "Everything in Pro",
        "Unlimited storage",
        "Dedicated manager",
        "24/7 support",
        "SLA guarantee",
      ],
    },
  ];

  return (
    <section className="py-20 px-4 bg-slate-50" id="pricing">
      <div className="max-w-5xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple pricing</h2>
        <p className="text-slate-600">Choose the plan that fits your team.</p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
        {plans.map((plan, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ y: -5 }}
            className={`relative p-8 bg-white rounded-3xl border ${
              plan.popular ? "border-blue-200 shadow-lift" : "border-slate-100 shadow-soft"
            }`}
          >
            {plan.popular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                Popular
              </span>
            )}

            <h3 className="text-xl font-bold text-slate-900 mb-1">{plan.name}</h3>
            <p className="text-slate-500 text-sm mb-4">{plan.desc}</p>

            <div className="mb-6">
              <span className="text-5xl font-bold text-slate-900">${plan.price}</span>
              <span className="text-slate-500 ml-1">/mo</span>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                  <Check className="w-5 h-5 text-blue-600 flex-shrink-0" strokeWidth={2} />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-3 rounded-full font-medium transition-all ${
                plan.popular
                  ? "bg-slate-900 text-white hover:bg-slate-800"
                  : "bg-slate-100 text-slate-900 hover:bg-slate-200"
              }`}
            >
              Get Started
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
