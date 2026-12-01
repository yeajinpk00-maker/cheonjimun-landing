import type { Metadata } from "next";

import { ApplySection } from "@/components/event/ApplySection";
import { CourseSection } from "@/components/event/CourseSection";
import { EventHeroSection } from "@/components/event/EventHeroSection";
import { NoticeSection } from "@/components/event/NoticeSection";
import { ParticipationSection } from "@/components/event/ParticipationSection";
import { PracticeSection } from "@/components/event/PracticeSection";
import { RewardSection } from "@/components/event/RewardSection";

export const metadata: Metadata = {
  title: "7일 발자국 챌린지",
  description: "하루 한 지문, 일주일 동안 나만의 읽는 흐름 만들기",
};

export default function EventPage() {
  return (
    <>
      <EventHeroSection />
      <PracticeSection />
      <ParticipationSection />
      <CourseSection />
      <RewardSection />
      <ApplySection />
      <NoticeSection />
    </>
  );
}
