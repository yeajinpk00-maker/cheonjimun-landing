// 흰 띠의 항목 하나 — 아이콘(장식) + 글자. 1024 이상은 띠 안 한 칸(항목 사이 1px 세로선은 SlideBand),
// 1024 미만은 작은 흰 카드 하나(위에서부터 아이콘 → 글, 가운데 정렬)
import type { ReactNode } from "react";

type SlideBandItemProps = {
  icon: ReactNode;
  children: ReactNode;
};

export function SlideBandItem({ icon, children }: SlideBandItemProps) {
  // 1024 미만 카드는 세로로 [아이콘 → 글]을 가운데 정렬하고 위쪽에 맞춘다(justify-start) — 카드 높이는 격자가 같게 늘이고,
  // 글 줄 수가 달라도 세 카드의 아이콘·진한 글 세로 위치가 같다.
  // 1024 이상은 [아이콘 + 글] 묶음이 글자 폭만큼이고 칸 나눔·세로선은 SlideBand가 맡는다. 아이콘은 글 묶음(1~2줄)의 세로 가운데
  return (
    <li className="flex items-center justify-center gap-4 px-2 text-center max-lg:flex-col max-lg:justify-start max-lg:gap-1 max-lg:rounded-xl max-lg:bg-white max-lg:py-2 max-lg:shadow-card lg:px-0 lg:text-left">
      <span className="block shrink-0 text-primary">{icon}</span>
      <div className="flex min-w-0 flex-col gap-1">{children}</div>
    </li>
  );
}
