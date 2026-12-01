// @vitest-environment jsdom
// 신청 폼 동작 테스트 — 사용자가 보는 역할·라벨로 요소를 찾고, fetch만 가짜로 바꿔 화면 상태를 검사한다 (SPEC 8장 폼 동작)
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent, { type UserEvent } from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ApplicationForm } from "@/components/event/ApplicationForm";
import { APPLICATION_SUCCESS_MESSAGE, NETWORK_ERROR_MESSAGE } from "@/lib/application/constants";
import { APPLICATION_ERROR_MESSAGES } from "@/lib/application/schema";

const VALID_INPUT = { nickname: "읽는새싹", email: "test@example.com", grade: "M2", gradeLabel: "중2" };

const REQUIRED_FIELD_MESSAGES = [
  APPLICATION_ERROR_MESSAGES.nicknameRequired,
  APPLICATION_ERROR_MESSAGES.emailRequired,
  APPLICATION_ERROR_MESSAGES.grade,
  APPLICATION_ERROR_MESSAGES.course,
  APPLICATION_ERROR_MESSAGES.privacyConsent,
];

const fetchMock = vi.fn<typeof fetch>();

function getNicknameInput(): HTMLInputElement {
  return screen.getByLabelText<HTMLInputElement>("닉네임");
}
function getEmailInput(): HTMLInputElement {
  return screen.getByLabelText<HTMLInputElement>("이메일");
}
function getGradeRadio(): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>("radio", { name: VALID_INPUT.gradeLabel });
}
function getSocraticCourseRadio(): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>("radio", { name: /소크라테스 AI 코스/ });
}
function getConsentCheckbox(): HTMLInputElement {
  return screen.getByRole<HTMLInputElement>("checkbox", { name: /수집·이용에 동의해요/ });
}
function getSubmitButton(): HTMLButtonElement {
  return screen.getByRole<HTMLButtonElement>("button", { name: "신청하기" });
}

async function fillValidForm(user: UserEvent) {
  await user.type(getNicknameInput(), VALID_INPUT.nickname);
  await user.type(getEmailInput(), VALID_INPUT.email);
  await user.click(getGradeRadio());
  await user.click(getSocraticCourseRadio());
  await user.click(getConsentCheckbox());
}

function createSuccessResponse(): Response {
  return Response.json(
    {
      ok: true,
      data: { nickname: VALID_INPUT.nickname, grade: VALID_INPUT.grade, course: "socratic_ai", stored: false },
      message: APPLICATION_SUCCESS_MESSAGE,
    },
    { status: 200 },
  );
}

let user: UserEvent;

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal("fetch", fetchMock);
  user = userEvent.setup();
  render(<ApplicationForm />);
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("ApplicationForm", () => {
  it("빈 채로 제출하면 필드 오류 5개가 보이고 API를 호출하지 않는다", async () => {
    await user.click(getSubmitButton());

    for (const message of REQUIRED_FIELD_MESSAGES) {
      expect(screen.getByText(message)).toBeTruthy();
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("오류 난 필드를 고치면 그 필드 오류만 사라진다", async () => {
    await user.click(getSubmitButton());

    await user.type(getNicknameInput(), "읽");

    expect(screen.queryByText(APPLICATION_ERROR_MESSAGES.nicknameRequired)).toBeNull();
    expect(getNicknameInput().getAttribute("aria-invalid")).toBeNull();
    for (const message of REQUIRED_FIELD_MESSAGES.slice(1)) {
      expect(screen.getByText(message)).toBeTruthy();
    }
  });

  it("전송 중 두 번 제출해도 API는 1번만 호출된다", async () => {
    // 응답을 붙잡아 두어 전송 중 상태를 유지한다
    let resolveResponse: (response: Response) => void = () => {};
    fetchMock.mockReturnValue(new Promise<Response>((resolve) => (resolveResponse = resolve)));
    await fillValidForm(user);
    const form = getSubmitButton().closest("form");
    if (!form) throw new Error("form을 찾지 못했습니다");

    // 버튼 비활성과 별개로, 같은 순간 들어온 submit 이벤트 2번을 isSubmittingRef가 막는지 본다
    fireEvent.submit(form);
    fireEvent.submit(form);

    const submittingButton = screen.getByRole<HTMLButtonElement>("button", { name: "신청 중…" });
    expect(submittingButton.disabled).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    resolveResponse(createSuccessResponse());
    expect(await screen.findByRole("heading", { name: "신청이 확인되었어요" })).toBeTruthy();
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("서버가 필드 오류를 돌려주면 해당 필드에 표시된다", async () => {
    fetchMock.mockResolvedValue(
      Response.json(
        {
          ok: false,
          error: {
            code: "VALIDATION_ERROR",
            message: "입력값을 확인해 주세요.",
            fields: { email: APPLICATION_ERROR_MESSAGES.emailFormat },
          },
        },
        { status: 400 },
      ),
    );
    await fillValidForm(user);

    await user.click(getSubmitButton());

    const emailError = await screen.findByText(APPLICATION_ERROR_MESSAGES.emailFormat);
    expect(getEmailInput().getAttribute("aria-invalid")).toBe("true");
    expect(getEmailInput().getAttribute("aria-describedby")).toContain(emailError.id);
  });

  it("네트워크 오류면 안내가 보이고 입력값이 유지된다", async () => {
    fetchMock.mockRejectedValue(new TypeError("Failed to fetch"));
    await fillValidForm(user);

    await user.click(getSubmitButton());

    const alert = await screen.findByRole("alert");
    expect(alert.textContent).toBe(NETWORK_ERROR_MESSAGE);
    expect(getNicknameInput().value).toBe(VALID_INPUT.nickname);
    expect(getEmailInput().value).toBe(VALID_INPUT.email);
    expect(getGradeRadio().checked).toBe(true);
    expect(getSocraticCourseRadio().checked).toBe(true);
    expect(getConsentCheckbox().checked).toBe(true);
  });

  it('성공하면 성공 안내가 보이고, "다시 신청하기"로 빈 폼이 된다', async () => {
    fetchMock.mockResolvedValue(createSuccessResponse());
    await fillValidForm(user);

    await user.click(getSubmitButton());

    expect(await screen.findByRole("heading", { name: "신청이 확인되었어요" })).toBeTruthy();
    expect(screen.getByRole("status").textContent).toContain(APPLICATION_SUCCESS_MESSAGE);

    await user.click(screen.getByRole("button", { name: "다시 신청하기" }));

    expect(getNicknameInput().value).toBe("");
    expect(getEmailInput().value).toBe("");
    expect(getGradeRadio().checked).toBe(false);
    expect(getSocraticCourseRadio().checked).toBe(false);
    expect(getConsentCheckbox().checked).toBe(false);
  });
});
