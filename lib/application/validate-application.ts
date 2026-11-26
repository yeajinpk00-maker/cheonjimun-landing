// 신청 요청 본문 검증 — 스키마 결과를 "정리된 데이터" 또는 "필드별 첫 메시지"로 바꾸는 순수 함수
import { applicationSchema, type ApplicationInput } from "@/lib/application/schema";

export type ApplicationField = keyof ApplicationInput;

/** 필드별 오류 메시지. 한 필드에 메시지는 1개(첫 번째 위반)만 둔다 (SPEC 7장) */
export type ApplicationFieldErrors = Partial<Record<ApplicationField, string>>;

export type ValidationResult =
  | { success: true; data: ApplicationInput }
  | { success: false; fields: ApplicationFieldErrors };

const APPLICATION_FIELDS = Object.keys(applicationSchema.shape) as ApplicationField[];

function isApplicationField(key: PropertyKey | undefined): key is ApplicationField {
  return typeof key === "string" && (APPLICATION_FIELDS as string[]).includes(key);
}

/** 요청 본문(unknown)을 검증해 성공 시 공백이 정리된 데이터를, 실패 시 필드별 첫 오류 메시지를 돌려준다. */
export function validateApplication(body: unknown): ValidationResult {
  const result = applicationSchema.safeParse(body);
  if (result.success) {
    return { success: true, data: result.data };
  }

  const fields: ApplicationFieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0];
    if (isApplicationField(field) && fields[field] === undefined) {
      fields[field] = issue.message;
    }
  }
  return { success: false, fields };
}
