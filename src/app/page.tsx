import Hero from "@/components/Hero";
import About from "@/components/About";
import StatsSection from "@/components/StatsSection";
import ServicesTabs from "@/components/ServicesTabs";
import Manufacturing from "@/components/Manufacturing";
import QualityIndustries from "@/components/QualityIndustries";
import Sustainability from "@/components/Sustainability";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import TrustMarquee from "@/components/TrustMarquee";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <StatsSection />
      <ServicesTabs />
      <Manufacturing />
      <QualityIndustries />
      <Sustainability />
      <Testimonials />
      <FAQ />
      <TrustMarquee />
      <Contact />
    </>
  );
}
