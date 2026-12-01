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
} as const;

type PillVariant = keyof typeof PILL_VARIANT_CLASS_NAMES;

type PillSize = keyof typeof PILL_SIZE_CLASS_NAMES;

type PillProps = {
  children: ReactNode;
  variant?: PillVariant;
  size?: PillSize;
};

export function Pill({ children, variant = "soft", size = "default" }: PillProps) {
  return (
    <span className={cn("inline-flex rounded-full", PILL_SIZE_CLASS_NAMES[size], PILL_VARIANT_CLASS_NAMES[variant])}>
      {children}
    </span>
  );
}
