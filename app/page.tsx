import { HabitSection } from "@/components/home/HabitSection";
import { HeroSection } from "@/components/home/HeroSection";
import { PassageSection } from "@/components/home/PassageSection";
import { ReadingFlowSection } from "@/components/home/ReadingFlowSection";
import { StudyModeSection } from "@/components/home/StudyModeSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ReadingFlowSection />
      <StudyModeSection />
      <PassageSection />
      <HabitSection />
    </>
  );
}
