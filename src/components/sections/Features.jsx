"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { 
  Zap, 
  Users, 
  BarChart3, 
  Lock, 
  Sparkles, 
  Workflow 
} from "lucide-react";

export default function Features() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);

  const features = [
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Lightning Fast",
      description: "Built for speed with optimized performance",
      color: "from-yellow-400 to-orange-500",
      span: "md:col-span-1",
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Real-time Collaboration",
      description: "Work together seamlessly with your team in real-time",
      color: "from-blue-400 to-cyan-500",
      span: "md:col-span-2",
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: "Analytics Dashboard",
      description: "Track progress with beautiful insights",
      color: "from-purple-400 to-pink-500",
      span: "md:col-span-2",
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: "Enterprise Security",
      description: "Bank-level encryption",
      color: "from-green-400 to-emerald-500",
      span: "md:col-span-1",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "AI-Powered Suggestions",
      description: "Smart automation that learns from your workflow",
      color: "from-indigo-400 to-purple-500",
      span: "md:col-span-1",
    },
    {
      icon: <Workflow className="w-6 h-6" />,
      title: "Custom Workflows",
      description: "Build automation that fits your process",
      color: "from-rose-400 to-red-500",
      span: "md:col-span-2",
    },
  ];

  return (
    <section ref={containerRef} className="py-24 bg-white">
      <motion.div 
        style={{ opacity, y }}
        className="container mx-auto px-4 sm:px-6 lg:px-8"
      >
        {/* Section Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <Badge className="mb-4 bg-indigo-50 text-indigo-700 border-indigo-200">
            Features
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6">
            Everything you need to
            <span className="block bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
              scale your team
            </span>
          </h2>
          <p className="text-lg text-slate-600">
            Powerful features designed to help teams collaborate and ship faster
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={feature.span}
            >
              <motion.div
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="h-full border-slate-200 hover:border-indigo-200 transition-colors overflow-hidden group cursor-pointer">
                  <CardContent className="p-8">
                    {/* Icon with gradient background */}
                    <motion.div
                      whileHover={{ rotate: 5, scale: 1.1 }}
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-6 shadow-lg`}
                    >
                      {feature.icon}
                    </motion.div>

                    {/* Content */}
                    <h3 className="text-xl font-semibold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {feature.description}
                    </p>

                    {/* Hover gradient line */}
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: index * 0.1 }}
                      className={`h-1 bg-gradient-to-r ${feature.color} mt-6 rounded-full opacity-0 group-hover:opacity-100 transition-opacity`}
                    />
                  </CardContent>
                </Card>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
