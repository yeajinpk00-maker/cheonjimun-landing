// 펼침 패널(배경·하위 목록)이 함께 쓰는 열림/닫힘 클래스 — 열 때만 위에서 8px 내려오며 나타나고, 닫을 때는 바로 숨긴다 (STYLE_GUIDE 7장)
export const MENU_PANEL_VISIBILITY_CLASS_NAMES = {
  open: "visible translate-y-0 opacity-100",
  closed: "invisible -translate-y-2 opacity-0",
} as const;
