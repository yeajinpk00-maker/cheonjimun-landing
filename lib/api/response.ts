// API 응답 생성 헬퍼 — 성공·실패 응답 형식을 한곳에서 만든다 (SPEC 7장). 웹 표준 Response만 써서 Next.js에 의존하지 않는다
import type { ErrorCode } from "@/lib/api/error-codes";
import type { ApiError, ApiSuccess } from "@/types/api";

const HTTP_STATUS = {
  OK: 200,
  BAD_REQUEST: 400,
  PAYLOAD_TOO_LARGE: 413,
  UNSUPPORTED_MEDIA_TYPE: 415,
  INTERNAL_SERVER_ERROR: 500,
} as const;

// 신청 결과는 사람마다 다르고 다시 쓰이면 안 되므로 성공·실패 모두 캐시하지 않는다 (SPEC 7장)
const NO_STORE_HEADERS = { "Cache-Control": "no-store" } as const;

// JSON 파싱·본문 형태·Content-Type·크기 오류는 사용자에게 같은 안내를 보여준다 (SPEC 7장)
const INVALID_REQUEST_MESSAGE = "요청 형식이 올바르지 않습니다.";

// 서버가 처리하지 못했을 때의 안내. 화면에서 응답을 읽을 수 없을 때도 같은 문구를 쓴다
export const INTERNAL_ERROR_MESSAGE = "잠시 후 다시 시도해 주세요.";

// 코드마다 상태와 공통 메시지가 하나로 정해져 있어, 호출하는 쪽은 코드만 고르면 된다
const ERROR_DEFINITIONS: Record<ErrorCode, { status: number; message: string }> = {
  INVALID_JSON: { status: HTTP_STATUS.BAD_REQUEST, message: INVALID_REQUEST_MESSAGE },
  INVALID_BODY: { status: HTTP_STATUS.BAD_REQUEST, message: INVALID_REQUEST_MESSAGE },
  VALIDATION_ERROR: { status: HTTP_STATUS.BAD_REQUEST, message: "입력값을 확인해 주세요." },
  UNSUPPORTED_MEDIA_TYPE: { status: HTTP_STATUS.UNSUPPORTED_MEDIA_TYPE, message: INVALID_REQUEST_MESSAGE },
  PAYLOAD_TOO_LARGE: { status: HTTP_STATUS.PAYLOAD_TOO_LARGE, message: INVALID_REQUEST_MESSAGE },
  INTERNAL_ERROR: { status: HTTP_STATUS.INTERNAL_SERVER_ERROR, message: INTERNAL_ERROR_MESSAGE },
};

/** 200 성공 응답 `{ ok: true, data, message }`을 만든다. */
export function createSuccessResponse<T>(data: T, message: string): Response {
  const body: ApiSuccess<T> = { ok: true, data, message };
  return Response.json(body, { status: HTTP_STATUS.OK, headers: NO_STORE_HEADERS });
}

/** 코드에 맞는 상태·메시지로 실패 응답 `{ ok: false, error }`을 만든다. fields는 VALIDATION_ERROR에서만 넘긴다. */
export function createErrorResponse(code: ErrorCode, fields?: Record<string, string>): Response {
  const { status, message } = ERROR_DEFINITIONS[code];
  const body: ApiError = { ok: false, error: { code, message, ...(fields && { fields }) } };
  return Response.json(body, { status, headers: NO_STORE_HEADERS });
}
