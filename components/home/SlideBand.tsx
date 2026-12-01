// 첫 화면 캐러셀 장 아래 흰 띠 — 항목 3개를 한 줄에 나누고, 아래에 출처·예시 안내를 붙인다
// 띠는 장 안에 있어 장을 넘기면 함께 바뀐다 (SPEC 5-1)
import type { ReactNode } from "react";

type SlideBandProps = {
  children: ReactNode;
  note: string;
};

export function SlideBand({ children, note }: SlideBandProps) {
  return (
    <div className="flex flex-col gap-2">
      <ul className="grid grid-cols-3 rounded-xl bg-white py-4 shadow-card lg:py-5 screen-shorter:py-3">{children}</ul>
      {/* 연보라 배경 위 작은 글씨라 ink-sub 대신 ink (STYLE_GUIDE 2장) */}
      <p className="text-center text-caption text-ink">{note}</p>
    </div>
  );
}
