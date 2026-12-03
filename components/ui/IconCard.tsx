// 아이콘 카드 — 윗줄 [아이콘 + 라벨·제목], 아랫줄 설명. `/event` 참여 방법·코스에서 쓴다 (STYLE_GUIDE 6장 카드 가운데 정렬)
// 같은 줄 카드끼리 높이가 같아도 내용 덩어리가 카드 가로·세로 가운데에 오도록 모두 가운데로 모은다
import type { ReactNode } from "react";

import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/utils/cn";

// sharedHeadColumn: 1024 미만 세로로 쌓인 카드끼리 [아이콘 + 라벨·제목] 묶음 폭을 맞춘다.
// 목록이 1fr | auto | 1fr 3칸 격자(grid-cols-centered-column)이고 카드가 그 칸을 이어받으면(subgrid),
// 가운데 칸 폭 = 가장 넓은 묶음이라 세 카드의 아이콘·제목 시작 x가 같다. 설명은 세 칸을 걸쳐 가운데 정렬
const SHARED_HEAD_COLUMN_CLASS_NAMES = {
  card: "max-lg:col-span-3 max-lg:grid max-lg:grid-cols-subgrid max-lg:gap-x-0",
  head: "max-lg:col-start-2 max-lg:justify-self-start",
  description: "max-lg:col-span-3",
} as const;

type IconCardProps = {
  // 장식 아이콘(aria-hidden). 뜻은 제목·설명 글자가 전달한다
  icon: ReactNode;
  title: string;
  description: string;
  label?: string;
  // 목록(부모)이 grid-cols-centered-column 격자일 때만 true — 위 SHARED_HEAD_COLUMN_CLASS_NAMES
  hasSharedHeadColumn?: boolean;
};

export function IconCard({ icon, title, description, label, hasSharedHeadColumn = false }: IconCardProps) {
  return (
    <Card
      variant="elevated"
      className={cn(
        "flex h-full flex-col items-center justify-center gap-3 text-center",
        hasSharedHeadColumn && SHARED_HEAD_COLUMN_CLASS_NAMES.card,
      )}
    >
      {/* 아이콘은 라벨·제목 두 줄 묶음의 세로 가운데에 맞춘다 */}
      <div className={cn("flex items-center gap-4", hasSharedHeadColumn && SHARED_HEAD_COLUMN_CLASS_NAMES.head)}>
        <span className="shrink-0 text-primary">{icon}</span>
        <div className="flex flex-col items-start gap-1 text-left">
          {label && <p className="text-label text-primary">{label}</p>}
          <h3 className="text-title-2 text-ink">{title}</h3>
        </div>
      </div>
      <p className={cn("text-body text-ink-sub", hasSharedHeadColumn && SHARED_HEAD_COLUMN_CLASS_NAMES.description)}>
        {description}
      </p>
    </Card>
  );
}
