// 신청 화면·API·테스트가 함께 쓰는 선택지·검증 상수 — API 값과 화면 문구를 한곳에서 관리한다 (React 의존 없음)

/** 학년 목록. value는 API 허용값(SPEC 6장), label은 화면 표시 */
export const GRADES = [
  { value: "M1", label: "중1" },
  { value: "M2", label: "중2" },
  { value: "M3", label: "중3" },
  { value: "H1", label: "고1" },
  { value: "H2", label: "고2" },
  { value: "H3", label: "고3" },
] as const;

/** 학년 API 허용값 (M1~H3) */
export type GradeValue = (typeof GRADES)[number]["value"];

/** 챌린지 코스 목록. value는 API 허용값(SPEC 6·7장), label·description은 화면 문구 */
export const COURSES = [
  { value: "socratic_ai", label: "소크라테스 AI 코스", description: "AI와 지문을 같이 읽고 문제를 풀어요." },
  { value: "past_exam", label: "기출 문제 코스", description: "지문을 읽고 바로 문제를 풀어요." },
] as const;

/** 코스 API 허용값 */
export type CourseValue = (typeof COURSES)[number]["value"];

/** 닉네임 길이 범위 (앞뒤 공백 제거 후) */
export const NICKNAME_MIN_LENGTH = 2;
export const NICKNAME_MAX_LENGTH = 12;

/** 이메일 최대 길이 (RFC 5321 경로 길이 제한) */
export const EMAIL_MAX_LENGTH = 254;

/** 신청 성공 응답 메시지 — 저장하지 않는 데모임을 함께 알린다 */
export const APPLICATION_SUCCESS_MESSAGE = "데모 신청이 확인되었습니다. 신청 정보는 저장되지 않습니다.";

/** 요청이 서버에 닿지 못했을 때(fetch 실패) 화면에 보여주는 안내 (SPEC 6장) */
export const NETWORK_ERROR_MESSAGE = "네트워크 연결을 확인하고 다시 시도해 주세요.";
