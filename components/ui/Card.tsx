// 둥근 카드 — 회색 카드(surface)와 연보라 배경 위 흰 카드(elevated) (STYLE_GUIDE 5·6장)
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

const CARD_VARIANT_CLASS_NAMES = {
  surface: "bg-surface",
  elevated: "bg-white shadow-card",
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
      className={cn(
        "rounded-xl",
        CARD_VARIANT_CLASS_NAMES[variant],
        hasPadding && CARD_PADDING_CLASS_NAME,
        className,
      )}
    >
      {children}
    </div>
  );
}
