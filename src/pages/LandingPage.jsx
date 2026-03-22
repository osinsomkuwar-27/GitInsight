import PageWrapper from "@/components/PageWrapper";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import StatsSection from "@/components/landing/StatsSection";
import Features from "@/components/landing/Features";
import HowItWorks from "@/components/landing/HowItWorks";
import Footer from "@/components/landing/Footer";
import StripedBackground from '@/components/ui/StripedBackground'

export default function LandingPage() {
  return (
    <PageWrapper>
        <StripedBackground>
        <div style={{ background: "#F4EFE8", minHeight: "100vh" }}>
          <Navbar />
          <Hero />
          <StatsSection />
          <Features />
          <HowItWorks />
          <Footer />
        </div>
        </StripedBackground>
    </PageWrapper>
  );
}
