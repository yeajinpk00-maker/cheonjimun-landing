// POST /api/applications — HTTP 처리(형식 확인·파싱·응답)만 하고 검증 규칙은 lib/application에 맡긴다. 저장하지 않는다
import { ERROR_CODES } from "@/lib/api/error-codes";
import { isDeclaredBodyTooLarge, readBodyWithLimit } from "@/lib/api/request-body";
import { createErrorResponse, createSuccessResponse } from "@/lib/api/response";
import { APPLICATION_SUCCESS_MESSAGE } from "@/lib/application/constants";
import { validateApplication } from "@/lib/application/validate-application";
import type { ApplicationSuccessData } from "@/types/api";

const JSON_MEDIA_TYPE = "application/json";

// "application/json; charset=utf-8"처럼 매개변수가 붙어도 허용한다 (SPEC 7장)
function isJsonContentType(contentType: string | null): boolean {
  const mediaType = contentType?.split(";")[0]?.trim().toLowerCase();
  return mediaType === JSON_MEDIA_TYPE;
}

// 배열·null·원시값은 JSON으로는 올바르지만 신청 본문이 될 수 없다
function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(request: Request): Promise<Response> {
  try {
    if (!isJsonContentType(request.headers.get("content-type"))) {
      return createErrorResponse(ERROR_CODES.UNSUPPORTED_MEDIA_TYPE);
    }

    // 헤더로 먼저 거르고(읽기 전 차단), 헤더가 없거나 거짓이어도 실제 읽은 바이트 수로 다시 거른다
    if (isDeclaredBodyTooLarge(request.headers.get("content-length"))) {
      return createErrorResponse(ERROR_CODES.PAYLOAD_TOO_LARGE);
    }
    const bodyResult = await readBodyWithLimit(request.body);
    if (bodyResult.isTooLarge) {
      return createErrorResponse(ERROR_CODES.PAYLOAD_TOO_LARGE);
    }

    let body: unknown;
    try {
      body = JSON.parse(bodyResult.text);
    } catch {
      return createErrorResponse(ERROR_CODES.INVALID_JSON);
    }

    if (!isPlainObject(body)) {
      return createErrorResponse(ERROR_CODES.INVALID_BODY);
    }

    const result = validateApplication(body);
    if (!result.success) {
      return createErrorResponse(ERROR_CODES.VALIDATION_ERROR, result.fields);
    }

    // 이메일은 응답에 넣지 않는다 (개인정보 최소 노출)
    const { nickname, grade, course } = result.data;
    const data = { nickname, grade, course, stored: false } satisfies ApplicationSuccessData;
    return createSuccessResponse(data, APPLICATION_SUCCESS_MESSAGE);
  } catch (error) {
    // 오류 메시지에 입력값(이메일)이 섞일 수 있어 오류 이름만 남긴다
    console.error("[POST /api/applications] unexpected error:", error instanceof Error ? error.name : "UnknownError");
    return createErrorResponse(ERROR_CODES.INTERNAL_ERROR);
  }
}
