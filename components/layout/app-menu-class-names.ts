// 데스크톱 펼침 패널(배경·하위 목록)이 함께 쓰는 열림/닫힘 클래스 — 열 때만 위에서 8px 내려오며 나타나고, 닫을 때는 바로 숨긴다 (STYLE_GUIDE 7장)
// 1024 미만 모바일 패널은 표시 여부(hidden)로만 여닫으므로 이 클래스는 데스크톱에만 건다
export const MENU_PANEL_VISIBILITY_CLASS_NAMES = {
  open: "lg:visible lg:translate-y-0 lg:opacity-100",
  closed: "lg:invisible lg:-translate-y-2 lg:opacity-0",
} as const;

// 하위 메뉴 한 줄(36 = label 글자 20 + 위아래 16, 모바일 패널은 터치 영역 44 = 위아래 24, 왼쪽 정렬).
// 글자색은 펼침 상태에 따라 따로 붙인다(cn은 같은 속성 충돌을 풀지 않음)
export const SUB_ITEM_CLASS_NAME =
  "block w-full cursor-pointer rounded-md px-3 py-2 text-center text-label whitespace-nowrap transition-colors duration-150 hover:bg-surface hover:text-primary focus-visible:bg-surface focus-visible:text-primary max-lg:rounded-none max-lg:px-5 max-lg:py-3 max-lg:text-left";
