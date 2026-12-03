import type { Metadata } from "next";

import { ApplySection } from "@/components/event/ApplySection";
import { CourseSection } from "@/components/event/CourseSection";
import { EventHeroSection } from "@/components/event/EventHeroSection";
import { EventScreen } from "@/components/event/EventScreen";
import { ParticipationSection } from "@/components/event/ParticipationSection";
import { PracticeSection } from "@/components/event/PracticeSection";
import { RewardSection } from "@/components/event/RewardSection";
import { APPLY_SECTION_ID, EVENT_METADATA } from "@/content/event";
import { EVENT_PATH, SITE_NAME, SITE_OPEN_GRAPH, SITE_SHARE_IMAGE } from "@/content/site";

// 공유 미리보기 제목은 탭 제목 템플릿("%s | 천지문")이 적용되지 않아 직접 붙인다.
// openGraph를 정의하면 루트의 파일 기반 공유 이미지도 덮어써지므로 같은 이미지를 다시 넣는다
const EVENT_SHARE_TITLE = `${EVENT_METADATA.title} | ${SITE_NAME}`;

export const metadata: Metadata = {
  title: EVENT_METADATA.title,
  description: EVENT_METADATA.description,
  openGraph: {
    ...SITE_OPEN_GRAPH,
    title: EVENT_SHARE_TITLE,
    description: EVENT_METADATA.description,
    url: EVENT_PATH,
    images: SITE_SHARE_IMAGE,
  },
  twitter: {
    card: "summary_large_image",
    title: EVENT_SHARE_TITLE,
    description: EVENT_METADATA.description,
    images: SITE_SHARE_IMAGE,
  },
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
