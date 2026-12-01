// `/event` 연습 내용 — 첫 화면 바로 아래. 챌린지가 연습하는 두 가지(이해 확인·읽은 날 기록)와 근거 연구 (SPEC 5-2, 3장 외부 근거)
// 아래 참여 방법 섹션이 연보라라 이 섹션은 흰 배경 + 연보라 카드로 구분한다. 데스크톱 2열, 모바일 세로
import type { ReactNode } from "react";

import { BookQuestionIcon } from "@/components/event/event-icons";
import { FootprintTrack } from "@/components/event/FootprintTrack";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PRACTICE, REWARD, type PracticeCard as PracticeCardContent } from "@/content/event";
import { NEW_TAB_NOTICE } from "@/content/site";

const PRACTICE_TITLE_ID = "practice-title";

type PracticeCardProps = {
  card: PracticeCardContent;
  // 제목 위 그림(아이콘 또는 작은 트랙)
  visual: ReactNode;
};

function PracticeCard({ card, visual }: PracticeCardProps) {
  return (
    <Card variant="soft" className="flex h-full flex-col items-start gap-4">
      {visual}
      <div className="flex flex-col gap-2">
        <h3 className="text-title-2 text-ink">{card.title}</h3>
        {/* 연보라 면 위라 보조 글자도 ink로 쓴다 (STYLE_GUIDE 2장) */}
        <p className="text-body text-ink">{card.description}</p>
      </div>
      <a
        href={card.source.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto text-caption text-ink underline underline-offset-2 transition-colors duration-150 hover:text-primary"
      >
        출처: {card.source.label}
        <span className="sr-only"> {NEW_TAB_NOTICE}</span>
      </a>
    </Card>
  );
}

export function PracticeSection() {
  return (
    <Section titleId={PRACTICE_TITLE_ID}>
      <div className="flex flex-col items-start gap-3">
        <Pill>{PRACTICE.tag}</Pill>
        <SectionHeading title={PRACTICE.title} titleId={PRACTICE_TITLE_ID} description={PRACTICE.description} />
      </div>
      <ul className="mt-8 grid gap-4 md:mt-10 lg:grid-cols-2 lg:gap-5">
        <li>
          <PracticeCard
            card={PRACTICE.comprehension}
            visual={
              // 아이콘 면(primary-soft)이 연보라 카드에 묻히지 않도록 흰 타일 위에 둔다
              <span className="flex size-16 items-center justify-center rounded-lg bg-white text-primary">
                <BookQuestionIcon className="size-12" />
              </span>
            }
          />
        </li>
        <li>
          <PracticeCard
            card={PRACTICE.record}
            visual={
              // 진행 상태는 예시라 보상 섹션과 같은 "학습 기록 예시"를 함께 표시한다 (SPEC 3장 예시 표기)
              <div className="flex w-full flex-col items-start gap-3">
                <Pill variant="white" size="small">
                  {REWARD.exampleLabel}
                </Pill>
                <div className="w-full">
                  <FootprintTrack size="small" />
                </div>
              </div>
            }
          />
        </li>
      </ul>
      <p className="mt-6 text-caption text-ink-sub">{PRACTICE.note}</p>
    </Section>
  );
}
