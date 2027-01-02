import { templateRegistry } from "@/lib/templates/templateRegistry";
import { SiteNavbar } from "@/components/common/SiteNavbar";
import { LandingHero } from "@/components/landing/LandingHero";
import { RecentProjectsStrip } from "@/components/landing/RecentProjectsStrip";
import { TemplateShowcaseSection } from "@/components/landing/TemplateShowcaseSection";
import { FeaturesSection } from "@/components/landing/FeaturesSection";
import { HowItWorksSection } from "@/components/landing/HowItWorksSection";
import { LandingFooter } from "@/components/landing/LandingFooter";

const LandingPage = () => {
  const templates = templateRegistry.getAll();

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-stone-900">
      <SiteNavbar />

      <main className="flex-1">
        <LandingHero templates={templates} />
        <RecentProjectsStrip />
        <TemplateShowcaseSection templates={templates} />
        <FeaturesSection />
        <HowItWorksSection />
      </main>

      <LandingFooter />
    </div>
  );
};

export default LandingPage;
