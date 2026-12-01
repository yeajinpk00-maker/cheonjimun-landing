// 동작 버튼 — 제출·초기화처럼 이동이 아닌 동작에 쓴다. 모양은 ButtonLink와 같다 (STYLE_GUIDE 6·7장)
import type { ReactNode } from "react";

import {
  BUTTON_BASE_CLASS_NAME,
  BUTTON_SHAPE_CLASS_NAMES,
  BUTTON_VARIANT_CLASS_NAMES,
  type ButtonShape,
  type ButtonVariant,
} from "@/components/ui/button-class-names";
import { cn } from "@/lib/utils/cn";

type ButtonProps = {
  children: ReactNode;
  id?: string;
  type?: "button" | "submit";
  variant?: ButtonVariant;
  shape?: ButtonShape;
  isDisabled?: boolean;
  onClick?: () => void;
  className?: string;
};

export function Button({
  children,
  id,
  type = "button",
  variant = "primary",
  shape = "default",
  isDisabled = false,
  onClick,
  className,
}: ButtonProps) {
  // 전송 중 투명도 0.6 (STYLE_GUIDE 7장). 비활성일 때는 포인터 반응을 꺼서 hover 색도 바뀌지 않게 한다
  return (
    <button
      id={id}
      type={type}
      disabled={isDisabled}
      onClick={onClick}
      className={cn(
        BUTTON_BASE_CLASS_NAME,
        BUTTON_VARIANT_CLASS_NAMES[variant],
        BUTTON_SHAPE_CLASS_NAMES[shape],
        "cursor-pointer disabled:pointer-events-none disabled:opacity-60",
        className,
      )}
    >
      {children}
    </button>
  );
}
