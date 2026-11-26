// 라벨 pill — primary-soft 바탕 + primary 글자 (STYLE_GUIDE 6장). 이벤트 카드 라벨·분야 목록에 쓴다
import type { ReactNode } from "react";

type PillProps = {
  children: ReactNode;
};

export function Pill({ children }: PillProps) {
  return <span className="inline-flex rounded-full bg-primary-soft px-3 py-1 text-label text-primary">{children}</span>;
}
