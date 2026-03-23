import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Features from "@/components/Features";
import AIInsight from "@/components/AIInsight";
import Premium from "@/components/Premium";
import Investor from "@/components/Investor";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <AIInsight />
        <Premium />
        <Investor />
        <CTA />
        <Footer />
      </main>
    </>
  );
}
