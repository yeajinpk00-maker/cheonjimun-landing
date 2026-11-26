// 신청 화면·API·테스트가 함께 쓰는 선택지 상수 — API 값과 화면 문구를 한곳에서 관리한다 (React 의존 없음)

/** 챌린지 코스 목록. value는 API 허용값(SPEC 6·7장), label·description은 화면 문구 */
export const COURSES = [
  { value: "socratic_ai", label: "소크라테스 AI 코스", description: "AI와 지문을 같이 읽고 문제를 풀어요." },
  { value: "past_exam", label: "기출 문제 코스", description: "지문을 읽고 바로 문제를 풀어요." },
] as const;
