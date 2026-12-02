"use client";

// 챌린지 신청 폼 — 화면 조립과 포커스 이동만 맡고, 상태·검증·전송은 useApplicationForm에 맡긴다 (SPEC 6장)
import { useEffect, useState, type FormEvent } from "react";

import { ApplicationSuccess } from "@/components/event/ApplicationSuccess";
import { CourseOptions } from "@/components/event/CourseOptions";
import { GradeField } from "@/components/event/GradeField";
import { PrivacyConsentField } from "@/components/event/PrivacyConsentField";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { getOptionId } from "@/components/ui/form-field-ids";
import { TextField } from "@/components/ui/TextField";
import { APPLICATION_FORM } from "@/content/event";
import { useApplicationForm, type SubmitOutcome } from "@/hooks/use-application-form";
import { COURSES, GRADES } from "@/lib/application/constants";
import type { ApplicationField } from "@/lib/application/validate-application";

const FIELD_IDS = {
  nickname: "application-nickname",
  email: "application-email",
  grade: "application-grade",
  course: "application-course",
  privacyConsent: "application-privacy-consent",
} as const satisfies Record<ApplicationField, string>;

const SUBMIT_BUTTON_ID = "application-submit";
const SUCCESS_TITLE_ID = "application-success-title";

// 학년·코스는 묶음(fieldset)이라 포커스를 받을 수 없어 첫 번째 라디오로 보낸다
const FOCUS_TARGET_IDS: Record<ApplicationField, string> = {
  ...FIELD_IDS,
  grade: getOptionId(FIELD_IDS.grade, GRADES[0].value),
  course: getOptionId(FIELD_IDS.course, COURSES[0].value),
};

/** 제출 결과마다 포커스를 옮길 요소. 공통 오류는 버튼이 비활성화되며 잃은 포커스를 버튼으로 되돌린다 */
function getFocusTargetId(outcome: SubmitOutcome): string | null {
  switch (outcome.type) {
    case "field-error":
      return FOCUS_TARGET_IDS[outcome.firstField];
    case "success":
      return SUCCESS_TITLE_ID;
    case "error":
      return SUBMIT_BUTTON_ID;
    case "ignored":
      return null;
  }
}

export function ApplicationForm() {
  const { values, fieldErrors, status, serverMessage, updateField, submit, reset } = useApplicationForm();
  // 매번 새 객체로 요청해, 같은 요소로 다시 옮기는 경우에도 effect가 실행되게 한다
  const [focusRequest, setFocusRequest] = useState<{ targetId: string } | null>(null);
  const isSubmitting = status === "submitting";

  // 렌더가 끝난 뒤 옮겨야 aria-invalid·오류 문구가 DOM에 들어간 상태로 스크린리더가 함께 읽는다
  useEffect(() => {
    if (focusRequest) {
      document.getElementById(focusRequest.targetId)?.focus();
    }
  }, [focusRequest]);

  async function handleFormSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const targetId = getFocusTargetId(await submit());
    if (targetId) {
      setFocusRequest({ targetId });
    }
  }

  function handleResetClick() {
    reset();
    setFocusRequest({ targetId: FIELD_IDS.nickname });
  }

  return (
    // 섹션 제목과 같은 왼쪽 선에 맞춘다 (가운데 정렬하면 넓은 화면에서 제목과 어긋난다)
    <Card variant={status === "success" ? "success" : "elevated"} className="w-full max-w-140">
      {/* 성공 안내가 나타날 때 읽히도록 상태 영역은 항상 그려 둔다 */}
      {/* 신청 상태는 신청 화면의 장식(마스코트)이 CSS로 읽는다(globals.css apply-success) */}
      <div role="status" data-application-status={status}>
        {status === "success" && serverMessage && (
          <ApplicationSuccess titleId={SUCCESS_TITLE_ID} message={serverMessage} onReset={handleResetClick} />
        )}
      </div>

      {status !== "success" && (
        // noValidate: 브라우저 기본 말풍선은 브라우저마다 문구·모양이 달라 SPEC 문구와 어긋나므로 끄고,
        // 같은 검증 함수(validateApplication)의 메시지를 aria-describedby로 연결해 보여준다
        <form noValidate onSubmit={handleFormSubmit} aria-busy={isSubmitting} className="flex flex-col gap-6">
          <TextField
            id={FIELD_IDS.nickname}
            name="nickname"
            label={APPLICATION_FORM.nickname.label}
            helpText={APPLICATION_FORM.nickname.help}
            autoComplete="nickname"
            value={values.nickname}
            error={fieldErrors.nickname}
            onChange={(nickname) => updateField("nickname", nickname)}
          />

          <TextField
            id={FIELD_IDS.email}
            name="email"
            type="email"
            label={APPLICATION_FORM.email.label}
            helpText={APPLICATION_FORM.email.help}
            autoComplete="email"
            value={values.email}
            error={fieldErrors.email}
            onChange={(email) => updateField("email", email)}
          />

          <GradeField
            groupId={FIELD_IDS.grade}
            value={values.grade}
            error={fieldErrors.grade}
            onChange={(grade) => updateField("grade", grade)}
          />

          <CourseOptions
            groupId={FIELD_IDS.course}
            value={values.course}
            error={fieldErrors.course}
            onChange={(course) => updateField("course", course)}
          />

          <PrivacyConsentField
            id={FIELD_IDS.privacyConsent}
            isChecked={values.privacyConsent}
            error={fieldErrors.privacyConsent}
            onChange={(isChecked) => updateField("privacyConsent", isChecked)}
          />

          {/* 비어 있는 alert 영역이 간격을 차지하지 않도록 여백은 문구에만 준다 */}
          <div>
            <div role="alert">
              {status === "error" && serverMessage && (
                <p className="mb-3 text-body font-bold text-danger">{serverMessage}</p>
              )}
            </div>
            <Button id={SUBMIT_BUTTON_ID} type="submit" shape="pill" isDisabled={isSubmitting} className="w-full">
              {isSubmitting ? APPLICATION_FORM.submit.submittingLabel : APPLICATION_FORM.submit.label}
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}
