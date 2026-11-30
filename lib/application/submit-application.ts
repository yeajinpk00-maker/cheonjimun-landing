// 신청 전송과 응답 해석 — 화면이 HTTP 응답 형식을 몰라도 되도록 "성공 / 필드 오류 / 공통 오류" 셋으로 바꾼다 (React 의존 없음)
import { ERROR_CODES } from "@/lib/api/error-codes";
import { INTERNAL_ERROR_MESSAGE } from "@/lib/api/response";
import { NETWORK_ERROR_MESSAGE } from "@/lib/application/constants";
import type { ApplicationInput } from "@/lib/application/schema";
import type { ApplicationFieldErrors } from "@/lib/application/validate-application";
import type { ApiResponse, ApplicationSuccessData } from "@/types/api";

const APPLICATION_API_PATH = "/api/applications";

export type SubmitApplicationResult =
  | { type: "success"; message: string }
  | { type: "field-error"; fields: ApplicationFieldErrors }
  | { type: "error"; message: string };

type Fetcher = (input: string, init: RequestInit) => Promise<Response>;

// fetch를 바로 기본값으로 두면 일부 환경에서 this가 풀려 "Illegal invocation"이 나므로 감싸서 넘긴다
const defaultFetcher: Fetcher = (input, init) => fetch(input, init);

// 응답 본문은 서버가 보장하지만, 프록시 오류 페이지 등 다른 형식이 올 수 있어 최소한의 모양만 확인한다
function isApiResponse(value: unknown): value is ApiResponse<ApplicationSuccessData> {
  if (typeof value !== "object" || value === null || !("ok" in value)) {
    return false;
  }
  if (value.ok === true) {
    return "message" in value && typeof value.message === "string";
  }
  return (
    value.ok === false &&
    "error" in value &&
    typeof value.error === "object" &&
    value.error !== null &&
    "message" in value.error &&
    typeof value.error.message === "string"
  );
}

/** 신청 API 응답을 화면이 쓰는 결과로 바꾼다. 읽을 수 없는 응답은 서버 오류와 같은 안내로 처리한다. */
export async function interpretApplicationResponse(response: Response): Promise<SubmitApplicationResult> {
  let body: unknown;
  try {
    body = await response.json();
  } catch {
    return { type: "error", message: INTERNAL_ERROR_MESSAGE };
  }

  if (!isApiResponse(body)) {
    return { type: "error", message: INTERNAL_ERROR_MESSAGE };
  }
  if (body.ok) {
    return { type: "success", message: body.message };
  }
  if (body.error.code === ERROR_CODES.VALIDATION_ERROR && body.error.fields) {
    return { type: "field-error", fields: body.error.fields };
  }
  // 400 형식 오류·415·500은 서버가 정한 안내를 그대로 보여준다 (SPEC 6장)
  return { type: "error", message: body.error.message };
}

/** 검증을 통과한 신청 입력을 API로 보내고 결과를 돌려준다. 요청이 서버에 닿지 못하면 네트워크 오류로 처리한다. */
export async function submitApplication(
  input: ApplicationInput,
  fetcher: Fetcher = defaultFetcher,
): Promise<SubmitApplicationResult> {
  let response: Response;
  try {
    response = await fetcher(APPLICATION_API_PATH, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(input),
    });
  } catch {
    return { type: "error", message: NETWORK_ERROR_MESSAGE };
  }
  return interpretApplicationResponse(response);
}
