// 왼쪽 아이콘 + 오른쪽 라벨·제목·설명 흰 카드 — 연보라 배경 섹션(`/event` 참여 방법·코스)에서 쓴다 (STYLE_GUIDE 6장)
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
    <Card variant="elevated" className="flex h-full items-start gap-4">
      <span className="shrink-0 text-primary">{icon}</span>
      <div className="flex flex-col gap-1">
        {label && <p className="text-label text-primary">{label}</p>}
        <h3 className="text-title-2 text-ink">{title}</h3>
        <p className="text-body text-ink-sub">{description}</p>
      </div>
    </Card>
  );
}
