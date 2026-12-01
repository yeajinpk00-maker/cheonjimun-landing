// 화면 2 기능 카드 — 번호 + h3 + 설명 + 미니 화면. 흰 배경 화면이라 카드는 surface, 미니 화면은 흰 면 (STYLE_GUIDE 4장)
import type { ReactNode } from "react";

import { TextLines } from "@/components/home/TextLines";
import type { FeatureCardContent } from "@/content/home";

type FeatureCardProps = {
  card: FeatureCardContent;
  children: ReactNode;
};

export function FeatureCard({ card, children }: FeatureCardProps) {
  return (
    <div className="flex h-full flex-col gap-4 rounded-xl bg-surface p-5 lg:p-6 screen-shorter:gap-3 screen-shorter:p-4">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-label text-primary screen-shorter:size-8">
          {card.number}
        </span>
        <h3 className="text-title-2 text-ink">{card.title}</h3>
      </div>
      <p className="text-body text-ink-sub screen-shorter:text-caption">
        <TextLines lines={card.descriptionLines} />
      </p>
      {/* 카드 높이가 달라도 미니 화면이 남은 높이를 채워 세 카드의 아래 끝이 맞는다 */}
      <div className="flex-1 rounded-lg bg-white p-4 screen-shorter:p-3">{children}</div>
    </div>
  );
}
