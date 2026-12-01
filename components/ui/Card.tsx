// 둥근 카드 — 회색 카드(surface), 연보라 배경 위 흰 카드(elevated), 흰 배경 위 연보라 카드(soft), 신청 성공 카드(success) (STYLE_GUIDE 5·6장)
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

const CARD_VARIANT_CLASS_NAMES = {
  surface: "bg-surface",
  elevated: "bg-white shadow-card",
  // 연보라 면 위 보조 글자는 ink-sub 대비가 부족해(4.25:1) ink로 쓴다 (STYLE_GUIDE 2장)
  soft: "bg-primary-soft",
  // 연보라 배경과 success-soft는 색 차이가 거의 없어(1.05:1) 그림자로 카드 경계를 유지한다
  success: "bg-success-soft shadow-card",
} as const;

// 이미지를 카드 끝까지 붙이는 카드는 hasPadding={false}로 두고 글자 영역에만 이 여백을 쓴다
export const CARD_PADDING_CLASS_NAME = "p-5 lg:p-7";

type CardVariant = keyof typeof CARD_VARIANT_CLASS_NAMES;

type CardProps = {
  children: ReactNode;
  variant?: CardVariant;
  hasPadding?: boolean;
  className?: string;
};

export function Card({ children, variant = "surface", hasPadding = true, className }: CardProps) {
  return (
    <div
      className={cn("rounded-xl", CARD_VARIANT_CLASS_NAMES[variant], hasPadding && CARD_PADDING_CLASS_NAME, className)}
    >
      {children}
    </div>
  );
}
