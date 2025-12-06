// src/components/Footer.jsx
import { Leaf } from "lucide-react";
import { Separator } from "./ui/separator";

export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden">
      {/* Subtle mesh gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent" />
      </div>

      <div className="glass border-t py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <Leaf className="h-8 w-8 text-primary" />
                <span className="text-2xl font-medium">EcoBloom</span>
              </div>
              <p className="text-muted-foreground">Sustainable plants for modern homes.</p>
            </div>

            {["Plants", "Care Guides", "About", "Contact"].map((col) => (
              <div key={col}>
                <h4 className="font-medium mb-4">{col}</h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li><a href="#" className="hover:text-primary transition-colors">Indoor</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Outdoor</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Pet Friendly</a></li>
                </ul>
              </div>
            ))}
          </div>

          <Separator className="my-12" />

          <div className="text-center text-muted-foreground">
            © 2025 EcoBloom. Made with 🌿 and calm design.
          </div>
        </div>
      </div>
    </footer>
  );
}