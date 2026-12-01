// 라벨 pill — 흰 바탕에서는 soft, 연보라·회색 배경 위에서는 white, 어두운 배경 위에서는 dark (STYLE_GUIDE 6장)
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

const PILL_VARIANT_CLASS_NAMES = {
  soft: "bg-primary-soft text-primary",
  white: "bg-white text-primary",
  // 어두운(ink) 배경 위 — 흰색 10% 면 + primary-soft 글자 (STYLE_GUIDE 2장 어두운 섹션)
  dark: "bg-white/10 text-primary-soft",
} as const;

type PillVariant = keyof typeof PILL_VARIANT_CLASS_NAMES;

type PillProps = {
  children: ReactNode;
  variant?: PillVariant;
};

export function Pill({ children, variant = "soft" }: PillProps) {
  return (
    <span className={cn("inline-flex rounded-full px-3 py-1 text-label", PILL_VARIANT_CLASS_NAMES[variant])}>
      {children}
    </span>
  );
}
