// 신청 스키마 경계값 테스트 — 닉네임 길이·공백, 이메일 길이, 허용값, 동의 여부 (SPEC 6·7장)
import { describe, expect, it } from "vitest";

import { COURSES, EMAIL_MAX_LENGTH, GRADES } from "@/lib/application/constants";
import { APPLICATION_ERROR_MESSAGES, applicationSchema } from "@/lib/application/schema";

const VALID_INPUT = {
  nickname: "읽는새싹",
  email: "test@example.com",
  grade: "M2",
  course: "socratic_ai",
  privacyConsent: true,
};

/** 기본 유효 입력에서 일부 필드만 바꿔 검증하고, 해당 필드의 첫 오류 메시지를 돌려준다(통과하면 undefined). */
function getFirstFieldMessage(field: keyof typeof VALID_INPUT, value: unknown): string | undefined {
  const result = applicationSchema.safeParse({ ...VALID_INPUT, [field]: value });
  return result.error?.issues.find((issue) => issue.path[0] === field)?.message;
}

// 로컬 64자 + 도메인 라벨 63자 이하로 조합해, 형식상 유효하면서 원하는 길이인 이메일을 만든다
function createEmailOfLength(length: number): string {
  const localPart = "a".repeat(64);
  const fixedDomain = `${"b".repeat(63)}.${"c".repeat(63)}.`;
  const topLevelDomain = ".com";
  const lastLabelLength = length - localPart.length - 1 - fixedDomain.length - topLevelDomain.length;
  return `${localPart}@${fixedDomain}${"d".repeat(lastLabelLength)}${topLevelDomain}`;
}

describe("nickname", () => {
  it("1자면 길이 오류 메시지를 반환한다", () => {
    expect(getFirstFieldMessage("nickname", "가")).toBe(APPLICATION_ERROR_MESSAGES.nicknameLength);
  });

  it("2자면 통과한다", () => {
    expect(getFirstFieldMessage("nickname", "가나")).toBeUndefined();
  });

  it("12자면 통과한다", () => {
    expect(getFirstFieldMessage("nickname", "가".repeat(12))).toBeUndefined();
  });

  it("13자면 길이 오류 메시지를 반환한다", () => {
    expect(getFirstFieldMessage("nickname", "가".repeat(13))).toBe(APPLICATION_ERROR_MESSAGES.nicknameLength);
  });

  it("공백만 있으면 입력 요청 메시지를 반환한다", () => {
    expect(getFirstFieldMessage("nickname", "   ")).toBe(APPLICATION_ERROR_MESSAGES.nicknameRequired);
  });

  it("공백을 제거한 뒤 1자면 길이 오류 메시지를 반환한다", () => {
    expect(getFirstFieldMessage("nickname", "  가  ")).toBe(APPLICATION_ERROR_MESSAGES.nicknameLength);
  });

  it("앞뒤 공백을 제거한 값으로 저장된다", () => {
    const result = applicationSchema.parse({ ...VALID_INPUT, nickname: "  읽는새싹  " });
    expect(result.nickname).toBe("읽는새싹");
  });
});

describe("email", () => {
  it(`${EMAIL_MAX_LENGTH}자면 통과한다`, () => {
    const email = createEmailOfLength(EMAIL_MAX_LENGTH);
    expect(email).toHaveLength(EMAIL_MAX_LENGTH);
    expect(getFirstFieldMessage("email", email)).toBeUndefined();
  });

  it(`${EMAIL_MAX_LENGTH + 1}자면 길이 오류 메시지를 반환한다`, () => {
    const email = createEmailOfLength(EMAIL_MAX_LENGTH + 1);
    expect(email).toHaveLength(EMAIL_MAX_LENGTH + 1);
    expect(getFirstFieldMessage("email", email)).toBe(APPLICATION_ERROR_MESSAGES.emailLength);
  });

  it("형식이 틀리면 형식 오류 메시지를 반환한다", () => {
    expect(getFirstFieldMessage("email", "test@example")).toBe(APPLICATION_ERROR_MESSAGES.emailFormat);
  });

  it("빈 값이면 입력 요청 메시지를 반환한다", () => {
    expect(getFirstFieldMessage("email", "")).toBe(APPLICATION_ERROR_MESSAGES.emailRequired);
  });

  it("앞뒤 공백을 제거한 값으로 저장된다", () => {
    const result = applicationSchema.parse({ ...VALID_INPUT, email: "  test@example.com  " });
    expect(result.email).toBe("test@example.com");
  });
});

describe("grade", () => {
  it.each(GRADES.map((grade) => grade.value))("허용값 %s는 통과한다", (value) => {
    expect(getFirstFieldMessage("grade", value)).toBeUndefined();
  });

  it("허용되지 않은 값이면 학년 선택 메시지를 반환한다", () => {
    expect(getFirstFieldMessage("grade", "M4")).toBe(APPLICATION_ERROR_MESSAGES.grade);
  });
});

describe("course", () => {
  it.each(COURSES.map((course) => course.value))("허용값 %s는 통과한다", (value) => {
    expect(getFirstFieldMessage("course", value)).toBeUndefined();
  });

  it("허용되지 않은 값이면 코스 선택 메시지를 반환한다", () => {
    expect(getFirstFieldMessage("course", "speed_reading")).toBe(APPLICATION_ERROR_MESSAGES.course);
  });
});

describe("privacyConsent", () => {
  it("true면 통과한다", () => {
    expect(getFirstFieldMessage("privacyConsent", true)).toBeUndefined();
  });

  it("false면 동의 요청 메시지를 반환한다", () => {
    expect(getFirstFieldMessage("privacyConsent", false)).toBe(APPLICATION_ERROR_MESSAGES.privacyConsent);
  });

  it('문자열 "true"면 동의 요청 메시지를 반환한다', () => {
    expect(getFirstFieldMessage("privacyConsent", "true")).toBe(APPLICATION_ERROR_MESSAGES.privacyConsent);
  });
});
