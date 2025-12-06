"use client";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ end, duration = 2 }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef();
  const isInView = useInView(nodeRef, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / (duration * 1000);

      if (progress < 1) {
        setCount(Math.floor(end * progress));
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [isInView, end, duration]);

  return <span ref={nodeRef}>{count}</span>;
}

export default function Stats() {
  const stats = [
    { value: 50, suffix: "K+", label: "Active Teams" },
    { value: 99, suffix: "%", label: "Uptime" },
    { value: 150, suffix: "+", label: "Countries" },
    { value: 4, suffix: ".9★", label: "Rating" },
  ];

  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="text-center"
          >
            <div className="text-4xl font-bold text-slate-900 mb-1">
              <AnimatedCounter end={stat.value} />
              {stat.suffix}
            </div>
            <div className="text-slate-500 text-sm">{stat.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
