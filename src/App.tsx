import { useCallback, useEffect, useState } from "react";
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

interface SheetCountResponse {
  status: "ok" | "error";
  count?: number;
}

const getSheetLeadCount = () =>
  new Promise<number>((resolve) => {
    const callbackName = `vocamateCount_${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const global = window as unknown as Record<string, (data: SheetCountResponse) => void>;
    const script = document.createElement("script");
    let settled = false;

    const finish = (count: number) => {
      if (settled) return;
      settled = true;
      delete global[callbackName];
      script.remove();
      resolve(count);
    };

    global[callbackName] = (data) => finish(data.status === "ok" ? Number(data.count ?? 0) : 0);
    script.onerror = () => finish(0);
    script.src = `${vocamateConfig.sheetsWebhookUrl}${vocamateConfig.sheetsWebhookUrl.includes("?") ? "&" : "?"}callback=${callbackName}`;
    document.body.appendChild(script);
    window.setTimeout(() => finish(0), 8000);
  });

export default function App() {
  const [selectedPackage, setSelectedPackage] = useState<PackageId>("super");
  const [leadCount, setLeadCount] = useState(0);

  const refreshLeadCount = useCallback(async () => {
    setLeadCount(await getSheetLeadCount());
  }, []);

  useEffect(() => {
    void refreshLeadCount();
  }, [refreshLeadCount]);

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
        <PreorderFormSection selectedPackage={selectedPackage} onSelect={setSelectedPackage} onSuccess={() => window.setTimeout(() => void refreshLeadCount(), 700)} />
      </main>
      <Footer />
    </>
  );
}
