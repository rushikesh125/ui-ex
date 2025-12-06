import Navbar from "@/components/shared/Navbar";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Features from "@/components/sections/Features";
import StickyScroll from "@/components/sections/StickyScroll";
import Pricing from "@/components/sections/Pricing";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/shared/Footer";
import ScrollToTop from "@/components/shared/ScrollToTop";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <Features />
      <StickyScroll />
      <Pricing />
      <CTA />
      <Footer />
      <ScrollToTop />
    </>
  );
}
