// src/app/plants/page.js
"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";

const products = [
  { name: "Monstera Deliciosa", price: "$68", care: "Low light", badge: "Best Seller" },
  { name: "Fiddle Leaf Fig", price: "$92", care: "Bright indirect", badge: "New" },
  { name: "Snake Plant", price: "$45", care: "Very low", badge: null },
  { name: "Peace Lily", price: "$58", care: "Low light", badge: "Air Purifying" },
  { name: "Bird of Paradise", price: "$120", care: "Bright light", badge: null },
  { name: "Calathea Orbifolia", price: "$78", care: "Medium light", badge: "Pet Friendly" },
];

export default function PlantsPage() {
  return (
    <>
      <section className="pt-32 pb-24 px-6">
        <div className="container mx-auto max-w-7xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-light tracking-tight">Our Plants</h1>
            <p className="mt-4 text-xl text-muted-foreground">Hand-selected for your home</p>
          </motion.div>

          {/* Search + Filter Bar */}
          <div className="flex flex-col md:flex-row gap-4 mb-12">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input placeholder="Search plants..." className="pl-12 h-14 rounded-full" />
            </div>
            <Button variant="outline" size="lg" className="rounded-full">
              <Filter className="mr-2 h-5 w-5" /> Filters
            </Button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -12 }}
                className="group"
              >
                <Card className="overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500">
                  <div className="aspect-square bg-muted/30 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    {p.badge && (
                      <Badge className="absolute top-4 left-4" variant="secondary">
                        {p.badge}
                      </Badge>
                    )}
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-6xl">Plant</span>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-medium">{p.name}</h3>
                    <p className="text-muted-foreground mt-1">{p.care} • {p.price}</p>
                    <Button className="w-full mt-6 rounded-full">Add to Cart</Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}