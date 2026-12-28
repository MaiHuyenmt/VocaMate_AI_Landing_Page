import { useMemo, useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { PainPointsSection } from "./components/PainPointsSection";
import { SolutionSection } from "./components/SolutionSection";
import { EcosystemSection } from "./components/EcosystemSection";
import { PricingSection } from "./components/PricingSection";
import { RoadmapSection } from "./components/RoadmapSection";
import { PreorderFormSection } from "./components/PreorderFormSection";
import { Footer } from "./components/Footer";
import { vocamateConfig, type PackageId } from "./data/vocamate";

const getLocalLeadCount = () => {
  try {
    const parsed = JSON.parse(localStorage.getItem("vocamate-leads") ?? "[]");
    return Array.isArray(parsed) ? parsed.length : 0;
  } catch {
    return 0;
  }
};

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<PackageId>("super");
  const [localLeadCount, setLocalLeadCount] = useState(getLocalLeadCount);
  const leadCount = useMemo(() => vocamateConfig.pricing.initialRegistered + localLeadCount, [localLeadCount]);

  const selectPackage = (id: PackageId) => {
    setSelectedPackage(id);
    window.setTimeout(() => document.getElementById("preorder-form")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <PainPointsSection />
        <SolutionSection />
        <EcosystemSection />
        <PricingSection selectedPackage={selectedPackage} leadCount={leadCount} onSelect={selectPackage} />
        <RoadmapSection />
        <PreorderFormSection selectedPackage={selectedPackage} onSelect={setSelectedPackage} onSuccess={() => setLocalLeadCount(getLocalLeadCount())} />
      </main>
      <Footer />
    </>
  );
}
