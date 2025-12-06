// src/app/page.js
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import PlantWave from "@/components/illustrations/PlantWave";
import { Leaf, Droplets, Sun, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setIsLoading(false), 1200); // Simulate loading
  }, []);

  return (
    <>
      {/* Hero Section (same as before, slightly reduced) */}
      <section className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 opacity-60" />
        <SVGCurve />

        <div className="container mx-auto max-w-5xl text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-light tracking-tight"
          >
            Bring Nature
            <span className="block text-primary">Home</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Sustainable plants and eco-friendly gardening supplies delivered with care.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-12 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button size="lg" className="rounded-full px-8">Shop Plants</Button>
            <Button size="lg" variant="outline" className="rounded-full px-8">Learn More</Button>
          </motion.div>
        </div>
      </section>

      {/* Bento Grid Features */}
      <section className="py-24 px-6 bg-background">
        <div className="container mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-light">Why Choose EcoBloom</h2>
            <p className="mt-4 text-lg text-muted-foreground">Everything designed for people and planet</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[minmax(200px,auto)]">
            {/* Card 1 - Large */}
            <BentoCard className="md:col-span-2 md:row-span-2" isLoading={isLoading}>
              <Leaf className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-2xl font-medium">100% Organic Plants</h3>
              <p className="text-muted-foreground mt-2">Grown without pesticides, delivered fresh from local farms.</p>
            </BentoCard>

            {/* Card 2 */}
            <BentoCard className="md:col-span-2" isLoading={isLoading}>
              <Droplets className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-medium">Carbon-Neutral Delivery</h3>
              <p className="text-muted-foreground">Every order offsets 2× its carbon footprint.</p>
            </BentoCard>

            {/* Card 3 - With illustration */}
            <BentoCard className="md:col-span-1 md:row-span-2 relative overflow-hidden" isLoading={isLoading}>
              <div className="absolute inset-0 opacity-20">
                <PlantWave />
              </div>
              <div className="relative z-10 flex flex-col justify-end h-full pb-8">
                <Sun className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-medium">Light & Care Guide</h3>
                <p className="text-muted-foreground">Personalized tips for every plant you adopt.</p>
              </div>
            </BentoCard>

            {/* Card 4 */}
            <BentoCard className="md:col-span-1" isLoading={isLoading}>
              <Heart className="h-10 w-10 text-primary mb-4" />
              <h3 className="text-xl font-medium">30-Day Happiness</h3>
              <p className="text-muted-foreground">Not thriving? We’ll replace it free.</p>
            </BentoCard>
          </div>
        </div>
      </section>

      {/* Sticky Scroll Section (text left, image right) */}
      <section className="py-32 px-6 bg-secondary/30">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-12">
              {["Hand-selected", "Eco-packaged", "Loved by 50k+ homes"].map((text, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="sticky top-32"
                >
                  <h3 className="text-3xl font-light mb-4">{text}</h3>
                  <p className="text-muted-foreground text-lg leading-relaxed">
                    {i === 0 && "Every plant is chosen by our botanists for health and beauty."}
                    {i === 1 && "Zero plastic. Recycled pots and biodegradable packaging only."}
                    {i === 2 && "Join a community that’s brought nature indoors sustainably."}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="relative h-[600px] rounded-3xl overflow-hidden">
              <AspectRatio ratio={3/4}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent z-10" />
                <div className="w-full h-full bg-muted/50 flex items-center justify-center">
                  <p className="text-3xl font-light text-muted-foreground">Plant Images Here</p>
                </div>
              </AspectRatio>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Reusable Bento Card with micro-interaction + skeleton
function BentoCard({ children, className, isLoading }) {
  if (isLoading) {
    return (
      <Card className={cn("p-8", className)}>
        <Skeleton className="h-12 w-12 rounded-full mb-4" />
        <Skeleton className="h-8 w-48 mb-2" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-4/5 mt-2" />
      </Card>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -8, transition: { type: "spring", stiffness: 300 } }}
      className="h-full"
    >
      <Card className={cn("h-full p-8 bg-card/80 backdrop-blur border border-border/50 shadow-sm hover:shadow-xl transition-shadow", className)}>
        <CardContent className="p-0 h-full flex flex-col justify-center">
          {children}
        </CardContent>
      </Card>
    </motion.div>
  );
}

function SVGCurve() {
  return (
    <svg className="absolute inset-0 w-full h-full -z-10 pointer-events-none" viewBox="0 0 1200 800">
      <motion.path
        d="M 0 400 Q 300 100, 600 400 T 1200 400"
        fill="none"
        stroke="hsl(142, 76%, 36%)"
        strokeWidth="2"
        opacity="0.15"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2 }}
      />
    </svg>
  );
}