import type { Metadata } from "next";

import { ApplySection } from "@/components/event/ApplySection";
import { CourseSection } from "@/components/event/CourseSection";
import { EventHeroSection } from "@/components/event/EventHeroSection";
import { EventScreen } from "@/components/event/EventScreen";
import { ParticipationSection } from "@/components/event/ParticipationSection";
import { PracticeSection } from "@/components/event/PracticeSection";
import { RewardSection } from "@/components/event/RewardSection";
import { APPLY_SECTION_ID } from "@/content/event";

export const metadata: Metadata = {
  title: "7일 발자국 챌린지",
  description: "하루 한 지문, 일주일 동안 나만의 읽는 흐름 만들기",
};

// 화면 5개 — 첫 화면 / 연습 / 참여 방법 + 코스 / 보상 / 신청(유의사항 포함). 배경은 연보라 ↔ 흰색으로 번갈아 (SPEC 5-2)
export default function EventPage() {
  return (
    <>
      <EventScreen tone="soft">
        <EventHeroSection />
      </EventScreen>
      <EventScreen tone="white">
        <PracticeSection />
      </EventScreen>
      <EventScreen tone="soft">
        <ParticipationSection />
        <CourseSection />
      </EventScreen>
      <EventScreen tone="white">
        <RewardSection />
      </EventScreen>
      <EventScreen tone="soft" id={APPLY_SECTION_ID} height="expandable">
        <ApplySection />
      </EventScreen>
    </>
  );
}
