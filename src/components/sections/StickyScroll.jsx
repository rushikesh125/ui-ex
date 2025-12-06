"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function StickyScroll() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const steps = [
    {
      title: "Create Your Workspace",
      description: "Set up your team workspace in seconds with customizable templates",
      image: "📋",
    },
    {
      title: "Invite Your Team",
      description: "Add team members and assign roles with granular permissions",
      image: "👥",
    },
    {
      title: "Build Your Workflow",
      description: "Design custom workflows that match your team's unique process",
      image: "⚡",
    },
    {
      title: "Ship Faster",
      description: "Track progress, automate tasks, and deliver results efficiently",
      image: "🚀",
    },
  ];

  return (
    <section ref={containerRef} className="relative py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
            How it works
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Get started in minutes and transform how your team works together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
          {/* Sticky Content - Left Side */}
          <div className="lg:sticky lg:top-32 lg:self-start space-y-8">
            {steps.map((step, index) => {
              const start = index / steps.length;
              const end = (index + 1) / steps.length;
              
              const opacity = useTransform(
                scrollYProgress,
                [start, start + 0.1, end - 0.1, end],
                [0.3, 1, 1, 0.3]
              );
              
              const scale = useTransform(
                scrollYProgress,
                [start, start + 0.1, end - 0.1, end],
                [0.95, 1, 1, 0.95]
              );

              return (
                <motion.div
                  key={index}
                  style={{ opacity, scale }}
                  className="space-y-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-slate-600 text-lg leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Visual Content - Right Side */}
          <div className="space-y-[50vh]">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5 }}
                className="flex items-center justify-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05, rotate: 5 }}
                  className="w-full h-80 rounded-2xl bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 flex items-center justify-center text-9xl shadow-lift"
                >
                  {step.image}
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
