// 페이지 섹션 틀 — <section aria-labelledby> + Container + 상하 여백 (STYLE_GUIDE 4장)
import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";
import { SCREEN_PADDING_CLASS_NAME } from "@/components/ui/screen-class-names";
import { cn } from "@/lib/utils/cn";

// cn()은 같은 속성의 클래스 충돌을 풀지 않으므로, 여백은 className 덮어쓰기 대신 변형으로 고른다
const SECTION_SPACING_CLASS_NAMES = {
  // 모바일은 짧은 섹션 사이가 화면 절반 가까이 비어 보여 64가 아닌 48로 둔다
  default: "py-12 md:py-20 lg:py-24",
  // 첫 화면은 이벤트 카드 버튼까지 스크롤 없이 보이도록 여백을 줄인다
  hero: "py-10 md:py-16",
  // 화면 단위 고정 화면(EventScreen) 안 — `/` 화면과 같은 여백, 낮은 화면일수록 줄인다
  screen: SCREEN_PADDING_CLASS_NAME,
} as const;

type SectionSpacing = keyof typeof SECTION_SPACING_CLASS_NAMES;

type SectionProps = {
  titleId: string;
  children: ReactNode;
  id?: string;
  spacing?: SectionSpacing;
  className?: string;
};

export function Section({ titleId, children, id, spacing = "default", className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={titleId} className={cn(SECTION_SPACING_CLASS_NAMES[spacing], className)}>
      <Container>{children}</Container>
    </section>
  );
}
