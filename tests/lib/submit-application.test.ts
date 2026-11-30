// 신청 전송·응답 해석 테스트 — 가짜 fetch와 Response로 화면이 받을 결과 3가지를 검사한다 (SPEC 6장 화면 상태)
import { describe, expect, it, vi } from "vitest";

import { INTERNAL_ERROR_MESSAGE } from "@/lib/api/response";
import { APPLICATION_SUCCESS_MESSAGE, NETWORK_ERROR_MESSAGE } from "@/lib/application/constants";
import type { ApplicationInput } from "@/lib/application/schema";
import { interpretApplicationResponse, submitApplication } from "@/lib/application/submit-application";

const VALID_INPUT: ApplicationInput = {
  nickname: "읽는새싹",
  email: "test@example.com",
  grade: "M2",
  course: "socratic_ai",
  privacyConsent: true,
};

function createJsonResponse(body: unknown, status: number): Response {
  return Response.json(body, { status });
}

describe("interpretApplicationResponse", () => {
  it("200 성공 응답이면 성공 결과와 API 메시지를 돌려준다", async () => {
    const response = createJsonResponse(
      {
        ok: true,
        data: { nickname: "읽는새싹", grade: "M2", course: "socratic_ai", stored: false },
        message: APPLICATION_SUCCESS_MESSAGE,
      },
      200,
    );

    expect(await interpretApplicationResponse(response)).toEqual({
      type: "success",
      message: APPLICATION_SUCCESS_MESSAGE,
    });
  });

  it("400 VALIDATION_ERROR면 필드 오류 결과로 fields를 돌려준다", async () => {
    const fields = { email: "이메일 형식을 확인해 주세요." };
    const response = createJsonResponse(
      { ok: false, error: { code: "VALIDATION_ERROR", message: "입력값을 확인해 주세요.", fields } },
      400,
    );

    expect(await interpretApplicationResponse(response)).toEqual({ type: "field-error", fields });
  });

  it("그 밖의 오류 응답이면 서버의 error.message를 공통 오류로 돌려준다", async () => {
    const response = createJsonResponse(
      { ok: false, error: { code: "INTERNAL_ERROR", message: "잠시 후 다시 시도해 주세요." } },
      500,
    );

    expect(await interpretApplicationResponse(response)).toEqual({
      type: "error",
      message: "잠시 후 다시 시도해 주세요.",
    });
  });

  it("응답 본문이 JSON이 아니면 서버 오류 안내를 공통 오류로 돌려준다", async () => {
    const response = new Response("<html>Bad Gateway</html>", {
      status: 502,
      headers: { "content-type": "text/html" },
    });

    expect(await interpretApplicationResponse(response)).toEqual({ type: "error", message: INTERNAL_ERROR_MESSAGE });
  });

  it("JSON이어도 약속한 응답 형식이 아니면 서버 오류 안내를 공통 오류로 돌려준다", async () => {
    const response = createJsonResponse({ status: "fail" }, 502);

    expect(await interpretApplicationResponse(response)).toEqual({ type: "error", message: INTERNAL_ERROR_MESSAGE });
  });
});

describe("submitApplication", () => {
  it("fetch가 실패하면 네트워크 오류 안내를 공통 오류로 돌려준다", async () => {
    const fetcher = vi.fn().mockRejectedValue(new TypeError("Failed to fetch"));

    expect(await submitApplication(VALID_INPUT, fetcher)).toEqual({ type: "error", message: NETWORK_ERROR_MESSAGE });
  });

  it("신청 입력을 JSON 본문으로 POST /api/applications에 보낸다", async () => {
    const fetcher = vi.fn().mockResolvedValue(
      createJsonResponse({ ok: true, data: {}, message: APPLICATION_SUCCESS_MESSAGE }, 200),
    );

    await submitApplication(VALID_INPUT, fetcher);

    expect(fetcher).toHaveBeenCalledWith("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(VALID_INPUT),
    });
  });
});
