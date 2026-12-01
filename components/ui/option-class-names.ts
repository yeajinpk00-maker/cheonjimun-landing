// 칩·카드형 선택지 공통 클래스 — 실제 라디오는 시각적으로만 숨기고(sr-only) 감싼 label이 모양을 맡는다 (STYLE_GUIDE 6·7장)

// 숨긴 라디오가 키보드 포커스를 받으면 label에 전역 focus-visible과 같은 링(2px primary, 간격 2px)을 그린다
export const OPTION_FOCUS_RING_CLASS_NAME =
  "has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary";

// 오류는 칩·카드마다가 아니라 묶음 바깥에 링 하나로 표시한다(빨간 테두리가 여러 개 겹쳐 보이지 않게).
// outline은 레이아웃을 차지하지 않아 오류가 생기거나 사라져도 칸이 움직이지 않는다 (STYLE_GUIDE 6장)
export const OPTION_GROUP_ERROR_RING_CLASS_NAME = "rounded-xl outline-2 outline-offset-4 outline-danger";
