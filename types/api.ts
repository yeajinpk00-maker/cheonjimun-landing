// API 응답 타입 — 서버(route)와 신청 폼이 같은 형식을 기대하도록 공유한다 (SPEC 7장)
import type { ErrorCode } from "@/lib/api/error-codes";
import type { ApplicationInput } from "@/lib/application/schema";

export type ApiSuccess<T> = {
  ok: true;
  data: T;
  message: string;
};

export type ApiError = {
  ok: false;
  error: {
    code: ErrorCode;
    message: string;
    fields?: Record<string, string>;
  };
};

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

/** 신청 성공 응답의 data — email은 응답에 넣지 않는다 (SPEC 7장) */
export type ApplicationSuccessData = Pick<ApplicationInput, "nickname" | "grade" | "course"> & { stored: false };
