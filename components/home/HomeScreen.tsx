// `/` 화면 하나 — <section aria-labelledby> + Container. 화면마다 배경색을 바꿔 구분하고,
// 화면 단위 스크롤 고정 구간(데스크톱 + 높이 640 이상)에서는 정확히 헤더를 뺀 한 화면 높이로 맞추고 시작점에 멈춘다 (STYLE_GUIDE 4장)
import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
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
  // data-snap-screen이 있는 페이지에서만 html에 스크롤 고정이 켜진다(globals.css).
  // 데스크톱 헤더가 화면 위에 붙어 있으므로 scroll-mt-header로 멈추는 위치·앵커 이동 위치를 헤더 아래로 맞춘다
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      data-snap-screen
      className={cn(
        "flex flex-col justify-center py-12 md:py-16 lg:scroll-mt-header lg:py-10 screen-short:py-6 screen-shorter:py-4",
        "snap-screen:h-screen-below-header snap-screen:snap-start",
        HOME_SCREEN_TONE_CLASS_NAMES[tone],
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
