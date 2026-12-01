// 페이지 공통 가로 폭 — 본문은 최대 1120px(좌우 여백 포함), 좌우 여백 모바일 20px / 태블릿 이상 24px
// 헤더는 데스크톱에서 화면 양 끝을 쓰도록 더 넓게(최대 1600px, 좌우 여백 32px) 둔다 (STYLE_GUIDE 4장)
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

// cn()은 같은 속성의 클래스 충돌을 풀지 않으므로, 폭은 className 덮어쓰기 대신 변형으로 고른다
const CONTAINER_WIDTH_CLASS_NAMES = {
  content: "max-w-280 px-5 md:px-6",
  header: "max-w-280 px-5 md:px-6 lg:max-w-400 lg:px-8",
} as const;

type ContainerWidth = keyof typeof CONTAINER_WIDTH_CLASS_NAMES;

type ContainerProps = {
  children: ReactNode;
  width?: ContainerWidth;
  className?: string;
};

export function Container({ children, width = "content", className }: ContainerProps) {
  return <div className={cn("mx-auto w-full", CONTAINER_WIDTH_CLASS_NAMES[width], className)}>{children}</div>;
}
