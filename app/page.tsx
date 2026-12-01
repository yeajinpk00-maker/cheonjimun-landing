import { ApplyLearningSection } from "@/components/home/ApplyLearningSection";
import { EyeTrackingSection } from "@/components/home/EyeTrackingSection";
import { FeaturesSection } from "@/components/home/FeaturesSection";
import { HeroCarouselSection } from "@/components/home/HeroCarouselSection";
import { TechnologySection } from "@/components/home/TechnologySection";

export default function HomePage() {
  return (
    <>
      <HeroCarouselSection />
      <FeaturesSection />
      <EyeTrackingSection />
      <ApplyLearningSection />
      <TechnologySection />
    </>
  );
}
