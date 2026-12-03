// 라벨 pill — 흰 바탕에서는 soft, 연보라·회색 배경 위에서는 white, 어두운 배경 위에서는 dark (STYLE_GUIDE 6장)
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

const PILL_VARIANT_CLASS_NAMES = {
  soft: "bg-primary-soft text-primary",
  white: "bg-white text-primary",
  // 어두운(ink) 배경 위 — 흰색 10% 면 + primary-soft 글자 (STYLE_GUIDE 2장 어두운 섹션)
  dark: "bg-white/10 text-primary-soft",
} as const;

// 작은 카드 안에서 쓰는 small은 글자·여백을 한 단계 줄인다
const PILL_SIZE_CLASS_NAMES = {
  default: "px-3 py-1 text-label",
  small: "px-2 py-0.5 text-caption",
  // 휴대폰 밖 주석 라벨(첫 화면 리포트) — 1024 미만은 좁은 화면에서 잘리지 않게 좌우 여백만 줄이고, 이상은 small과 같다
  annotation: "px-1 py-0.5 text-caption lg:px-2",
  // `/event` 보상 카드 칩 — 1024 미만은 제목과 한 줄에 놓여 small, 이상은 default와 같다
  responsive: "px-2 py-0.5 text-caption lg:px-3 lg:py-1 lg:text-label",
} as const;

type PillVariant = keyof typeof PILL_VARIANT_CLASS_NAMES;

type PillSize = keyof typeof PILL_SIZE_CLASS_NAMES;

type PillProps = {
  children: ReactNode;
  variant?: PillVariant;
  size?: PillSize;
  // 특정 화면 폭에서만 모양을 바꿀 때(예: 1024 미만은 알약 없이 글자만)
  className?: string;
};

export function Pill({ children, variant = "soft", size = "default", className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full",
        PILL_SIZE_CLASS_NAMES[size],
        PILL_VARIANT_CLASS_NAMES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
