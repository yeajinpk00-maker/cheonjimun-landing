// 흰 띠의 항목 하나 — 아이콘(데스크톱만, 장식) + 글자. 항목 사이는 1px 세로선으로 나눈다
import type { ReactNode } from "react";

type SlideBandItemProps = {
  icon: ReactNode;
  children: ReactNode;
};

export function SlideBandItem({ icon, children }: SlideBandItemProps) {
  // 모바일 3칸은 폭이 좁아 아이콘을 빼고 글자만 가운데 정렬한다. 1024 미만은 칸 위쪽에 맞춰(items-start)
  // 설명·보상 줄 수가 달라도 진한 첫 줄(수치·날짜 라벨)의 세로 위치가 세 칸에서 같다.
  // 1024 이상은 [아이콘 + 글] 묶음이 글자 폭만큼이고 칸 나눔·세로선은 SlideBand가 맡는다.
  // 아이콘은 글 묶음(1~2줄)의 세로 가운데
  return (
    <li className="flex items-center justify-center gap-4 max-lg:items-start border-l border-line px-2 text-center first:border-l-0 lg:border-l-0 lg:px-0 lg:text-left">
      <span className="hidden shrink-0 text-primary lg:block">{icon}</span>
      <div className="flex min-w-0 flex-col gap-1">{children}</div>
    </li>
  );
}
