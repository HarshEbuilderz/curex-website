import { useRef } from "react";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import SolutionsSection from "../components/SolutionsSection";
import HowItWorksSection from "../components/HowItWorksSection";
import SignalsSection from "../components/SignalsSection";
import SpecialtyGuidesSection from "../components/SpecialtyGuidesSection";
import SampleReportSection from "../components/SampleReportSection";
import Footer from "../components/Footer";

const Home = () => {
  const scanInputRef = useRef(null);

  const handleFocusScan = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => {
      scanInputRef.current?.focus();
    }, 350);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <Navbar onFocusScan={handleFocusScan} />
      <main className="flex-1">
        <HeroSection inputRef={scanInputRef} />
        <SolutionsSection />
        <HowItWorksSection />
        <SignalsSection />
        <SpecialtyGuidesSection />
        <SampleReportSection onFocusScan={handleFocusScan} />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
