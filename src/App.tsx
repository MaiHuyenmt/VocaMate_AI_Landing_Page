import { useCallback, useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { PainPointsSection } from "./components/PainPointsSection";
import { SolutionSection } from "./components/SolutionSection";
import { PricingSection } from "./components/PricingSection";
import { RoadmapSection } from "./components/RoadmapSection";
import { PreorderFormSection } from "./components/PreorderFormSection";
import { Footer } from "./components/Footer";
import { isPreorderPackageSoldOut, vocamateConfig, type PackageClaims, type PackageId } from "./data/vocamate";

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
  const [selectedPackage, setSelectedPackage] = useState<PackageId | null>(() => {
    const saved = localStorage.getItem("vocamate-selected-package");
    return saved === "super" || saved === "early" || saved === "pioneer" || saved === "standard" ? saved : "super";
  });
  const [leadCount, setLeadCount] = useState(0);
  const [claimedByPackage, setClaimedByPackage] = useState<PackageClaims>({});

  const refreshPackageClaims = useCallback(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem("vocamate-leads") ?? "[]");
      const claims: PackageClaims = {};
      if (Array.isArray(parsed)) {
        parsed.forEach((lead) => {
          const id = lead?.packageId as PackageId | undefined;
          if (id === "super" || id === "early" || id === "pioneer" || id === "standard") {
            claims[id] = (claims[id] ?? 0) + 1;
          }
        });
      }
      setClaimedByPackage(claims);
    } catch {
      setClaimedByPackage({});
    }
  }, []);

  const refreshLeadCount = useCallback(async () => {
    setLeadCount(await getSheetLeadCount());
  }, []);

  useEffect(() => {
    void refreshLeadCount();
    refreshPackageClaims();
  }, [refreshLeadCount, refreshPackageClaims]);

  useEffect(() => {
    if (!selectedPackage) return;
    const pkg = vocamateConfig.pricing.packages.find((item) => item.id === selectedPackage);
    if (pkg && isPreorderPackageSoldOut(pkg, claimedByPackage)) {
      setSelectedPackage(null);
      localStorage.removeItem("vocamate-selected-package");
      return;
    }
    localStorage.setItem("vocamate-selected-package", selectedPackage);
  }, [claimedByPackage, selectedPackage]);

  const selectPackage = (id: PackageId) => {
    const pkg = vocamateConfig.pricing.packages.find((item) => item.id === id);
    if (!pkg || isPreorderPackageSoldOut(pkg, claimedByPackage)) return;
    setSelectedPackage(id);
    localStorage.setItem("vocamate-selected-package", id);
    window.setTimeout(() => document.getElementById("preorder-form")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <div className="w-full overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <PainPointsSection />
        <SolutionSection />
        <PricingSection selectedPackage={selectedPackage} leadCount={leadCount} onSelect={selectPackage} claimedByPackage={claimedByPackage} />
        <RoadmapSection />
        <PreorderFormSection selectedPackage={selectedPackage} claimedByPackage={claimedByPackage} onSelect={setSelectedPackage} onSuccess={() => window.setTimeout(() => { void refreshLeadCount(); refreshPackageClaims(); }, 700)} />
      </main>
      <Footer />
    </div>
  );
}
