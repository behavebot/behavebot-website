import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import AnalyticsPreview from "@/components/AnalyticsPreview";
import Roadmap from "@/components/Roadmap";
import StrategicVision from "@/components/StrategicVision";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <AnalyticsPreview />
        <Roadmap />
        <StrategicVision />
        <CTA />
        <Footer />
      </main>
    </>
  );
}
