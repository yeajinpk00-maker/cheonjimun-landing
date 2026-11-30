// API 에러 코드 — 응답 헬퍼(lib/api/response.ts)와 응답 타입(types/api.ts)이 함께 쓰는 유일한 정의 (SPEC 7장)

export const ERROR_CODES = {
  INVALID_JSON: "INVALID_JSON",
  INVALID_BODY: "INVALID_BODY",
  VALIDATION_ERROR: "VALIDATION_ERROR",
  UNSUPPORTED_MEDIA_TYPE: "UNSUPPORTED_MEDIA_TYPE",
  PAYLOAD_TOO_LARGE: "PAYLOAD_TOO_LARGE",
  INTERNAL_ERROR: "INTERNAL_ERROR",
} as const;

export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES];
