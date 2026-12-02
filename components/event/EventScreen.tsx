// `/event` 화면 하나 — 섹션(1~2개)을 감싸 `/`와 같은 화면 단위 스크롤 고정을 건다 (SPEC 5-2, STYLE_GUIDE 4장)
// 배경은 화면마다 번갈아(연보라 ↔ 흰색) 고정이 없는 1024 미만에서도 화면 경계가 보이게 한다
import type { ReactNode } from "react";

import { SNAP_SCREEN_CLASS_NAMES, type SnapScreenHeight } from "@/components/ui/screen-class-names";
import { cn } from "@/lib/utils/cn";

const EVENT_SCREEN_TONE_CLASS_NAMES = {
  soft: "bg-primary-soft",
  white: "bg-white",
} as const;

type EventScreenTone = keyof typeof EVENT_SCREEN_TONE_CLASS_NAMES;

type EventScreenProps = {
  tone: EventScreenTone;
  children: ReactNode;
  // 앵커(#apply) 이동이 화면 시작점에 멈추도록 id는 화면에 둔다
  id?: string;
  height?: SnapScreenHeight;
};

export function EventScreen({ tone, children, id, height = "fixed" }: EventScreenProps) {
  return (
    <div
      id={id}
      data-snap-screen
      className={cn(
        "flex flex-col justify-center",
        SNAP_SCREEN_CLASS_NAMES[height],
        EVENT_SCREEN_TONE_CLASS_NAMES[tone],
      )}
    >
      {children}
    </div>
  );
}
