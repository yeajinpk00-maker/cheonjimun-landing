// 버튼 모양 클래스 — 링크(ButtonLink)와 동작 버튼(Button)이 같은 모양을 쓰도록 한곳에 둔다 (STYLE_GUIDE 6·7장)

// transition-colors에는 box-shadow가 빠져 있어, ring까지 함께 전환되도록 기본 transition을 쓴다
export const BUTTON_BASE_CLASS_NAME =
  "inline-flex h-12 items-center justify-center gap-2 px-6 text-body-lg font-bold transition duration-150 ease-out md:h-13";

// cn()은 같은 속성의 클래스 충돌을 풀지 않으므로 모서리는 className 덮어쓰기 대신 변형으로 고른다
// pill은 신청 버튼·랜딩 버튼처럼 앱의 알약형 버튼 모양이 필요한 곳에 쓴다 (STYLE_GUIDE 6장)
export const BUTTON_SHAPE_CLASS_NAMES = {
  default: "rounded-lg",
  pill: "rounded-full",
} as const;

export type ButtonShape = keyof typeof BUTTON_SHAPE_CLASS_NAMES;

// hover: 변형은 Tailwind v4에서 @media (hover: hover) 안에서만 적용되어 터치 기기에는 남지 않는다
// secondary의 테두리는 inset ring(box-shadow)이라 border와 달리 버튼 크기·레이아웃을 바꾸지 않는다
export const BUTTON_VARIANT_CLASS_NAMES = {
  primary: "bg-primary text-white hover:bg-primary-strong active:bg-primary-strong",
  secondary:
    "bg-primary-soft text-primary hover:text-primary-strong hover:inset-ring-2 hover:inset-ring-primary",
  // 연보라 배경 위에서는 secondary(연보라 면)가 묻히므로 흰 면 + primary 링을 쓴다
  outline: "bg-white text-primary inset-ring-2 inset-ring-primary hover:bg-primary-soft",
} as const;

export type ButtonVariant = keyof typeof BUTTON_VARIANT_CLASS_NAMES;
