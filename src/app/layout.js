// src/app/layout.js  ←  Replace the old scroll bar with this

import "./globals.css";
import { GeistSans } from "geist/font/sans";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";  // ← NEW COMPONENT

export const metadata = {
  title: "EcoBloom — Eco-Friendly Plants & Home Gardening",
  description: "Bring nature home with sustainable plants and accessories",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.className} antialiased bg-background`}>
        <Navbar />
        <ScrollProgress />        {/* ← This one works */}
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}