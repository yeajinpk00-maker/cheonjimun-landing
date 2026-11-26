// 신청 입력 zod 스키마 — 서버(최종 판정)와 신청 폼(즉시 피드백)이 함께 쓰므로 서버 전용 코드를 넣지 않는다
import { z } from "zod";

import {
  COURSES,
  EMAIL_MAX_LENGTH,
  GRADES,
  NICKNAME_MAX_LENGTH,
  NICKNAME_MIN_LENGTH,
} from "@/lib/application/constants";

// 사용자에게 그대로 보여주는 필드별 메시지 (SPEC 7장 에러 메시지 표)
export const APPLICATION_ERROR_MESSAGES = {
  nicknameRequired: "닉네임을 입력해 주세요.",
  nicknameLength: `닉네임은 ${NICKNAME_MIN_LENGTH}~${NICKNAME_MAX_LENGTH}자로 입력해 주세요.`,
  emailRequired: "이메일을 입력해 주세요.",
  emailFormat: "이메일 형식을 확인해 주세요.",
  emailLength: `이메일은 ${EMAIL_MAX_LENGTH}자 이하로 입력해 주세요.`,
  grade: "학년을 선택해 주세요.",
  course: "코스를 선택해 주세요.",
  privacyConsent: "개인정보 수집·이용에 동의해 주세요.",
} as const;

const GRADE_VALUES = GRADES.map((grade) => grade.value);
const COURSE_VALUES = COURSES.map((course) => course.value);

/**
 * 신청 요청 본문 스키마. 정의되지 않은 필드는 z.object 기본 동작으로 버린다.
 * 같은 필드에서 여러 규칙이 어긋나면 위에 둔 규칙의 메시지가 먼저 나온다(빈 값 → 길이 → 형식).
 */
export const applicationSchema = z.object({
  nickname: z
    .string({ error: APPLICATION_ERROR_MESSAGES.nicknameRequired })
    .trim()
    .min(1, { error: APPLICATION_ERROR_MESSAGES.nicknameRequired })
    .min(NICKNAME_MIN_LENGTH, { error: APPLICATION_ERROR_MESSAGES.nicknameLength })
    .max(NICKNAME_MAX_LENGTH, { error: APPLICATION_ERROR_MESSAGES.nicknameLength }),
  email: z
    .string({ error: APPLICATION_ERROR_MESSAGES.emailRequired })
    .trim()
    .min(1, { error: APPLICATION_ERROR_MESSAGES.emailRequired })
    .max(EMAIL_MAX_LENGTH, { error: APPLICATION_ERROR_MESSAGES.emailLength })
    // 길이 검사를 통과한 값만 형식을 검사해, 너무 긴 값에 형식 메시지가 함께 붙지 않게 한다
    .pipe(z.email({ error: APPLICATION_ERROR_MESSAGES.emailFormat })),
  grade: z.enum(GRADE_VALUES, { error: APPLICATION_ERROR_MESSAGES.grade }),
  course: z.enum(COURSE_VALUES, { error: APPLICATION_ERROR_MESSAGES.course }),
  // boolean true만 허용 — false·문자열 "true"·누락은 모두 동의하지 않은 것으로 본다
  privacyConsent: z.literal(true, { error: APPLICATION_ERROR_MESSAGES.privacyConsent }),
});

/** 검증을 통과한(공백 정리된) 신청 입력 */
export type ApplicationInput = z.infer<typeof applicationSchema>;
