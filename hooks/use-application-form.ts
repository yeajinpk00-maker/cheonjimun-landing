// 신청 폼 상태와 제출 — 입력값·필드 오류·전송 상태·서버 메시지를 관리한다. DOM(포커스)은 화면 컴포넌트가 맡는다
import { useRef, useState } from "react";

import type { COURSES, GRADES } from "@/lib/application/constants";
import { submitApplication } from "@/lib/application/submit-application";
import {
  validateApplication,
  type ApplicationField,
  type ApplicationFieldErrors,
} from "@/lib/application/validate-application";

type GradeValue = (typeof GRADES)[number]["value"];
type CourseValue = (typeof COURSES)[number]["value"];

/** 화면의 입력값. 선택하지 않은 학년·코스는 빈 문자열로 둔다 */
export type ApplicationFormValues = {
  nickname: string;
  email: string;
  grade: "" | GradeValue;
  course: "" | CourseValue;
  privacyConsent: boolean;
};

/** error는 네트워크·서버 공통 오류만 뜻한다. 필드 오류는 fieldErrors로 따로 표시한다 */
export type ApplicationFormStatus = "idle" | "submitting" | "success" | "error";

/** 제출 결과 — 화면이 포커스를 어디로 옮길지 정하는 데 쓴다 */
export type SubmitOutcome =
  | { type: "field-error"; firstField: ApplicationField }
  | { type: "success" }
  | { type: "error" }
  | { type: "ignored" };

const INITIAL_VALUES: ApplicationFormValues = {
  nickname: "",
  email: "",
  grade: "",
  course: "",
  privacyConsent: false,
};

// 첫 오류 필드를 화면 위에서부터 찾기 위한 순서
const FIELD_ORDER: readonly ApplicationField[] = ["nickname", "email", "grade", "course", "privacyConsent"];

function findFirstErrorField(fields: ApplicationFieldErrors): ApplicationField {
  return FIELD_ORDER.find((field) => fields[field] !== undefined) ?? FIELD_ORDER[0];
}

export function useApplicationForm() {
  const [values, setValues] = useState<ApplicationFormValues>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<ApplicationFieldErrors>({});
  const [status, setStatus] = useState<ApplicationFormStatus>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  // state는 다음 렌더에야 바뀌므로, 같은 순간에 들어온 두 번째 제출은 즉시 바뀌는 ref로 막는다
  const isSubmittingRef = useRef(false);

  /** 값을 바꾸고, 사용자가 고친 그 필드의 오류만 지운다 */
  function updateField<K extends keyof ApplicationFormValues>(field: K, value: ApplicationFormValues[K]) {
    setValues((previous) => ({ ...previous, [field]: value }));
    setFieldErrors((previous) => {
      if (previous[field] === undefined) {
        return previous;
      }
      const next = { ...previous };
      delete next[field];
      return next;
    });
  }

  async function submit(): Promise<SubmitOutcome> {
    if (isSubmittingRef.current) {
      return { type: "ignored" };
    }

    // 서버와 같은 검증 함수로 먼저 검사해, 틀린 입력은 전송하지 않는다
    const validation = validateApplication(values);
    if (!validation.success) {
      setFieldErrors(validation.fields);
      setServerMessage(null);
      setStatus("idle");
      return { type: "field-error", firstField: findFirstErrorField(validation.fields) };
    }

    isSubmittingRef.current = true;
    setFieldErrors({});
    setServerMessage(null);
    setStatus("submitting");

    try {
      const result = await submitApplication(validation.data);
      if (result.type === "success") {
        setServerMessage(result.message);
        setStatus("success");
        return { type: "success" };
      }
      if (result.type === "field-error") {
        setFieldErrors(result.fields);
        setStatus("idle");
        return { type: "field-error", firstField: findFirstErrorField(result.fields) };
      }
      // 실패해도 values는 그대로 두어 입력값을 유지한 채 다시 시도할 수 있다
      setServerMessage(result.message);
      setStatus("error");
      return { type: "error" };
    } finally {
      isSubmittingRef.current = false;
    }
  }

  /** "다시 신청하기" — 빈 폼으로 되돌린다 */
  function reset() {
    setValues(INITIAL_VALUES);
    setFieldErrors({});
    setServerMessage(null);
    setStatus("idle");
  }

  return { values, fieldErrors, status, serverMessage, updateField, submit, reset };
}
