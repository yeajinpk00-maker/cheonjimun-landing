// 휴대폰 틀 — 이미지가 아닌 CSS(radius-xl + 8px ink 테두리)로 그린다. 안에는 캡처 이미지(PhoneFrame)나 직접 그린 화면을 넣는다 (STYLE_GUIDE 8장)
// 안쪽을 자르지 않는다(틀 밖으로 나가는 라벨이 있는 리포트 화면). 캡처 이미지는 PhoneFrame에서 자른다
import type { ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

type PhoneShellProps = {
  children: ReactNode;
  // 폭 등 틀 바깥 크기
  className?: string;
};

export function PhoneShell({ children, className }: PhoneShellProps) {
  return <div className={cn("rounded-xl border-8 border-ink bg-ink", className)}>{children}</div>;
}
