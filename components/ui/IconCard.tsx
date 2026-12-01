// 아이콘 카드 — 윗줄 [아이콘 + 라벨·제목], 아랫줄 설명. `/event` 참여 방법·코스에서 쓴다 (STYLE_GUIDE 6장 카드 가운데 정렬)
// 같은 줄 카드끼리 높이가 같아도 내용 덩어리가 카드 가로·세로 가운데에 오도록 모두 가운데로 모은다
import type { ReactNode } from "react";

import { Card } from "@/components/ui/Card";

type IconCardProps = {
  // 장식 아이콘(aria-hidden). 뜻은 제목·설명 글자가 전달한다
  icon: ReactNode;
  title: string;
  description: string;
  label?: string;
};

export function IconCard({ icon, title, description, label }: IconCardProps) {
  return (
    <Card variant="elevated" className="flex h-full flex-col items-center justify-center gap-3 text-center">
      {/* 아이콘은 라벨·제목 두 줄 묶음의 세로 가운데에 맞춘다 */}
      <div className="flex items-center gap-4">
        <span className="shrink-0 text-primary">{icon}</span>
        <div className="flex flex-col items-start gap-1 text-left">
          {label && <p className="text-label text-primary">{label}</p>}
          <h3 className="text-title-2 text-ink">{title}</h3>
        </div>
      </div>
      <p className="text-body text-ink-sub">{description}</p>
    </Card>
  );
}
