// 페이지 공통 가로 폭 — 최대 1120px(좌우 여백 포함), 좌우 여백 모바일 20px / 태블릿 이상 24px
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

export function Container({ children, className }: ContainerProps) {
  return <div className={cn("mx-auto w-full max-w-280 px-5 md:px-6", className)}>{children}</div>;
}
