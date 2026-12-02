// `/` 화면 하나 — <section aria-labelledby> + Container. 화면마다 배경색을 바꿔 구분하고,
// 화면 단위 스크롤 고정 구간(데스크톱 + 높이 640 이상)에서는 정확히 헤더를 뺀 한 화면 높이로 맞추고 시작점에 멈춘다 (STYLE_GUIDE 4장)
import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { SCREEN_PADDING_CLASS_NAME, SNAP_SCREEN_CLASS_NAMES } from "@/components/ui/screen-class-names";
import { cn } from "@/lib/utils/cn";

export const HOME_SCREEN_TONE_CLASS_NAMES = {
  soft: "bg-primary-soft",
  white: "bg-white",
  surface: "bg-surface",
  dark: "bg-ink text-white",
} as const;

export type HomeScreenTone = keyof typeof HOME_SCREEN_TONE_CLASS_NAMES;

/** 화면 안 블록(제목·본문·안내)을 세로로 쌓는 간격. 낮은 화면일수록 줄인다 */
export const SCREEN_STACK_CLASS_NAME = "flex flex-col gap-8 lg:gap-10 screen-short:gap-6 screen-shorter:gap-4";

type HomeScreenProps = {
  titleId: string;
  tone: HomeScreenTone;
  children: ReactNode;
  id?: string;
};

export function HomeScreen({ titleId, tone, children, id }: HomeScreenProps) {
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      data-snap-screen
      className={cn(
        "flex flex-col justify-center",
        SCREEN_PADDING_CLASS_NAME,
        SNAP_SCREEN_CLASS_NAMES.fixed,
        HOME_SCREEN_TONE_CLASS_NAMES[tone],
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
