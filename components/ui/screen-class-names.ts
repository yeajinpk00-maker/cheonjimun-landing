// 화면 단위 스크롤 고정 클래스 — `/`와 `/event`가 함께 쓴다 (STYLE_GUIDE 4장)
// data-snap-screen이 있는 페이지에서만 html에 스크롤 고정이 켜진다(globals.css).
// 헤더 아래에 멈추는 것은 html의 scroll-padding-top(globals.css)이 맡는다
export const SNAP_SCREEN_CLASS_NAMES = {
  // 정확히 헤더를 뺀 한 화면 높이 — 화면마다 멈추는 간격이 같다
  fixed: "snap-screen:h-screen-below-header snap-screen:snap-start",
  // 내용이 한 화면보다 길 수 있는 화면(신청 폼). 시작점에는 멈추고, 길면 내용만큼 늘어나 안에서 이어서 스크롤된다
  expandable: "snap-screen:min-h-screen-below-header snap-screen:snap-start",
} as const;

export type SnapScreenHeight = keyof typeof SNAP_SCREEN_CLASS_NAMES;

/** 화면 위아래 여백. 낮은 화면일수록 줄인다 */
export const SCREEN_PADDING_CLASS_NAME = "py-12 md:py-16 lg:py-10 screen-short:py-6 screen-shorter:py-4";
