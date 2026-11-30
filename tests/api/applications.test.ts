// POST /api/applications 테스트 — 서버 없이 route의 POST를 직접 호출해 상태 코드와 JSON을 검사한다 (SPEC 8장)
import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/applications/route";
import { MAX_REQUEST_BODY_BYTES } from "@/lib/api/request-body";
import * as validateApplicationModule from "@/lib/application/validate-application";

const API_URL = "http://localhost/api/applications";

const VALID_BODY = {
  nickname: "읽는새싹",
  email: "test@example.com",
  grade: "M2",
  course: "socratic_ai",
  privacyConsent: true,
};

type RequiredField = keyof typeof VALID_BODY;

/** JSON 본문 요청을 만든다. */
function createJsonRequest(body: unknown): Request {
  return createRawRequest(JSON.stringify(body), "application/json");
}

/**
 * 원문 본문과 Content-Type을 직접 지정한 요청을 만든다.
 * 문자열 본문은 Request가 text/plain을 자동으로 붙이므로, Content-Type이 없는 요청은 바이트 본문으로 만든다.
 */
function createRawRequest(body: string, contentType?: string): Request {
  const headers = contentType ? { "content-type": contentType } : undefined;
  const requestBody = contentType ? body : new TextEncoder().encode(body);
  return new Request(API_URL, { method: "POST", headers, body: requestBody });
}

function withoutField(field: RequiredField): Partial<typeof VALID_BODY> {
  const body: Partial<typeof VALID_BODY> = { ...VALID_BODY };
  delete body[field];
  return body;
}

afterEach(() => {
  vi.restoreAllMocks();
});

describe("POST /api/applications 성공", () => {
  it("정상 입력이면 200과 정리된 신청 정보를 반환한다", async () => {
    const response = await POST(createJsonRequest(VALID_BODY));

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({
      ok: true,
      data: { nickname: "읽는새싹", grade: "M2", course: "socratic_ai", stored: false },
      message: "데모 신청이 확인되었습니다. 신청 정보는 저장되지 않습니다.",
    });
  });

  it("성공 응답에는 email이 포함되지 않는다", async () => {
    const response = await POST(createJsonRequest(VALID_BODY));
    const text = await response.text();

    expect(text).not.toContain("email");
    expect(text).not.toContain(VALID_BODY.email);
  });

  it("정의되지 않은 필드는 무시하고 200을 반환한다", async () => {
    const response = await POST(createJsonRequest({ ...VALID_BODY, isAdmin: true }));
    const json = await response.json();

    expect(response.status).toBe(200);
    expect(json.data).not.toHaveProperty("isAdmin");
  });

  it("charset이 붙은 application/json은 허용한다", async () => {
    const response = await POST(createRawRequest(JSON.stringify(VALID_BODY), "application/json; charset=utf-8"));

    expect(response.status).toBe(200);
  });
});

describe("POST /api/applications 검증 오류", () => {
  it.each(Object.keys(VALID_BODY) as RequiredField[])(
    "필수값 %s이(가) 없으면 400 VALIDATION_ERROR와 해당 필드 메시지를 반환한다",
    async (field) => {
      const response = await POST(createJsonRequest(withoutField(field)));
      const json = await response.json();

      expect(response.status).toBe(400);
      expect(json.error.code).toBe("VALIDATION_ERROR");
      expect(json.error.message).toBe("입력값을 확인해 주세요.");
      expect(Object.keys(json.error.fields)).toEqual([field]);
    },
  );

  it("이메일 형식이 틀리면 400과 fields.email을 반환한다", async () => {
    const response = await POST(createJsonRequest({ ...VALID_BODY, email: "test@" }));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error.fields.email).toBe("이메일 형식을 확인해 주세요.");
  });

  it("허용되지 않은 grade면 400과 fields.grade를 반환한다", async () => {
    const response = await POST(createJsonRequest({ ...VALID_BODY, grade: "M4" }));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error.fields.grade).toBe("학년을 선택해 주세요.");
  });

  it("허용되지 않은 course면 400과 fields.course를 반환한다", async () => {
    const response = await POST(createJsonRequest({ ...VALID_BODY, course: "speed_reading" }));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error.fields.course).toBe("코스를 선택해 주세요.");
  });

  it("privacyConsent가 false면 400과 fields.privacyConsent를 반환한다", async () => {
    const response = await POST(createJsonRequest({ ...VALID_BODY, privacyConsent: false }));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error.fields.privacyConsent).toBe("개인정보 수집·이용에 동의해 주세요.");
  });

  it('privacyConsent가 문자열 "true"면 400과 fields.privacyConsent를 반환한다', async () => {
    const response = await POST(createJsonRequest({ ...VALID_BODY, privacyConsent: "true" }));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error.fields.privacyConsent).toBe("개인정보 수집·이용에 동의해 주세요.");
  });

  it("닉네임이 공백뿐이면 400과 fields.nickname을 반환한다", async () => {
    const response = await POST(createJsonRequest({ ...VALID_BODY, nickname: "   " }));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error.fields.nickname).toBe("닉네임을 입력해 주세요.");
  });

  it("닉네임이 12자를 넘으면 400과 fields.nickname을 반환한다", async () => {
    const response = await POST(createJsonRequest({ ...VALID_BODY, nickname: "가".repeat(13) }));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error.fields.nickname).toBe("닉네임은 2~12자로 입력해 주세요.");
  });
});

describe("POST /api/applications 요청 형식 오류", () => {
  it("깨진 JSON이면 400 INVALID_JSON을 반환한다", async () => {
    const response = await POST(createRawRequest('{"nickname": "읽는새싹",', "application/json"));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json).toEqual({ ok: false, error: { code: "INVALID_JSON", message: "요청 형식이 올바르지 않습니다." } });
  });

  it("본문이 배열이면 400 INVALID_BODY를 반환한다", async () => {
    const response = await POST(createJsonRequest([VALID_BODY]));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error.code).toBe("INVALID_BODY");
  });

  it("본문이 null이면 400 INVALID_BODY를 반환한다", async () => {
    const response = await POST(createJsonRequest(null));
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error.code).toBe("INVALID_BODY");
  });

  it("Content-Type이 없으면 415 UNSUPPORTED_MEDIA_TYPE을 반환한다", async () => {
    const response = await POST(createRawRequest(JSON.stringify(VALID_BODY)));
    const json = await response.json();

    expect(response.status).toBe(415);
    expect(json.error.code).toBe("UNSUPPORTED_MEDIA_TYPE");
  });

  it("Content-Type이 text/plain이면 415 UNSUPPORTED_MEDIA_TYPE을 반환한다", async () => {
    const response = await POST(createRawRequest(JSON.stringify(VALID_BODY), "text/plain"));
    const json = await response.json();

    expect(response.status).toBe(415);
    expect(json.error.code).toBe("UNSUPPORTED_MEDIA_TYPE");
  });
});

describe("POST /api/applications 본문 크기 제한", () => {
  const encoder = new TextEncoder();

  it("Content-Length가 10KB를 넘으면 본문을 읽기 전에 413 PAYLOAD_TOO_LARGE를 반환한다", async () => {
    // 실제 본문은 작아도 헤더가 한도를 넘으면 읽지 않고 거른다
    const request = new Request(API_URL, {
      method: "POST",
      headers: { "content-type": "application/json", "content-length": String(MAX_REQUEST_BODY_BYTES + 1) },
      body: JSON.stringify(VALID_BODY),
    });

    const response = await POST(request);
    const json = await response.json();

    expect(response.status).toBe(413);
    expect(json).toEqual({ ok: false, error: { code: "PAYLOAD_TOO_LARGE", message: "요청 형식이 올바르지 않습니다." } });
  });

  it("Content-Length 없이 본문이 10KB를 넘으면 413 PAYLOAD_TOO_LARGE를 반환한다", async () => {
    const oversizedBody = JSON.stringify({ ...VALID_BODY, padding: "a".repeat(MAX_REQUEST_BODY_BYTES) });
    const request = createRawRequest(oversizedBody, "application/json");
    expect(request.headers.get("content-length")).toBeNull();

    const response = await POST(request);
    const json = await response.json();

    expect(response.status).toBe(413);
    expect(json.error.code).toBe("PAYLOAD_TOO_LARGE");
  });

  it("본문이 정확히 10KB면 크기 제한에 걸리지 않는다", async () => {
    // JSON 뒤 공백은 파싱에 영향이 없어 바이트 수만 한도에 맞춘다
    const json = JSON.stringify(VALID_BODY);
    const body = json + " ".repeat(MAX_REQUEST_BODY_BYTES - encoder.encode(json).byteLength);
    expect(encoder.encode(body).byteLength).toBe(MAX_REQUEST_BODY_BYTES);

    const response = await POST(createRawRequest(body, "application/json"));

    expect(response.status).toBe(200);
  });

  it("본문이 비어 있으면 400 INVALID_JSON을 반환한다", async () => {
    const request = new Request(API_URL, { method: "POST", headers: { "content-type": "application/json" } });

    const response = await POST(request);
    const json = await response.json();

    expect(response.status).toBe(400);
    expect(json.error.code).toBe("INVALID_JSON");
  });
});

describe("POST /api/applications 캐시", () => {
  it("성공 응답에는 Cache-Control: no-store가 붙는다", async () => {
    const response = await POST(createJsonRequest(VALID_BODY));

    expect(response.status).toBe(200);
    expect(response.headers.get("cache-control")).toBe("no-store");
  });

  it("실패 응답에는 Cache-Control: no-store가 붙는다", async () => {
    const response = await POST(createJsonRequest(withoutField("email")));

    expect(response.status).toBe(400);
    expect(response.headers.get("cache-control")).toBe("no-store");
  });
});

describe("POST /api/applications 서버 오류", () => {
  it("예상하지 못한 오류면 500 INTERNAL_ERROR를 반환하고 내부 정보를 노출하지 않는다", async () => {
    const internalDetail = "db password leaked in stack";
    vi.spyOn(validateApplicationModule, "validateApplication").mockImplementation(() => {
      throw new Error(internalDetail);
    });
    vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await POST(createJsonRequest(VALID_BODY));
    const text = await response.text();

    expect(response.status).toBe(500);
    expect(JSON.parse(text)).toEqual({ ok: false, error: { code: "INTERNAL_ERROR", message: "잠시 후 다시 시도해 주세요." } });
    expect(text).not.toContain(internalDetail);
  });
});
