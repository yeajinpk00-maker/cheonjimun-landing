// 선 아이콘 틀 — 아이콘 패키지 없이 인라인 SVG로 그리고, 색은 글자 색(currentColor)을 따른다
// 아이콘은 모두 장식이라 aria-hidden. 뜻은 옆 글자가 전달한다 (STYLE_GUIDE 6장)
import type { ReactNode } from "react";

export type IconProps = {
  className?: string;
};

type LineIconProps = IconProps & {
  children: ReactNode;
};

export function LineIcon({ className, children }: LineIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {children}
    </svg>
  );
}
