import Navbar from "../components/home/Navbar";
import Hero from "../components/home/Hero";
import TrustBar from "../components/home/TrustBar";
import Problem from "../components/home/Problem";
import Solution from "../components/home/Solution";
import HowItWorks from "../components/home/HowItWorks";
import WhyNexora from "../components/home/WhyNexora";
import DashboardPreview from "../components/home/DashboardPreview";
import FAQ from "../components/home/FAQ";
import FinalCTA from "../components/home/FinalCTA";
import Footer from "../components/home/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <TrustBar />
      <Problem />
      <Solution />
      <HowItWorks />
      <WhyNexora />
      <DashboardPreview />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  );
}