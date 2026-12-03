// @vitest-environment jsdom
// 플로팅 챗봇 테스트 — 누르면 "준비 중" 안내가 뜨고, 닫으면 챗봇이 사라지며 포커스가 문서 처음(로고)으로 옮겨 가는지,
// 모바일에서 터치로 끌어 닫기 영역에 놓으면 사라지고, 다른 곳에 놓으면 그 자리에 머무는지,
// 모바일 첫 화면에서는 숨고 첫 화면 절반을 넘게 내리면 보이는지 확인한다 (SPEC 5장)
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Link from "next/link";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FloatingActions } from "@/components/layout/FloatingActions";
import { FLOATING_ACTIONS, SITE_LOGO_ID, UNAVAILABLE_MENU_NOTICE } from "@/content/site";

// 맨 위로 버튼이 없는 `/event`에 있는 것으로 둔다
vi.mock("next/navigation", () => ({ usePathname: () => "/event" }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

// 실기기와 같은 터치 포인터 이벤트
const TOUCH = { pointerId: 1, pointerType: "touch", button: 0 } as const;

// 모바일 폭으로 두고, jsdom은 배치를 계산하지 않아 모든 요소의 위치를 닫기 영역(화면 아래 가운데) 자리로 정해 준다
function setUpMobileLayout() {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: true, media: query }));
  vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
    DOMRect.fromRect({ x: 150, y: 720, width: 56, height: 56 }),
  );
}

function renderWithLogo() {
  render(
    <>
      <Link id={SITE_LOGO_ID} href="/">
        천지문
      </Link>
      <FloatingActions />
    </>,
  );
}

describe("FloatingActions", () => {
  it("챗봇을 누르면 이동 없이 준비 중 안내를 보여준다", async () => {
    const user = userEvent.setup();
    renderWithLogo();

    await user.click(screen.getByRole("button", { name: "천지문 챗봇" }));

    expect(screen.getByRole("status").textContent).toBe(UNAVAILABLE_MENU_NOTICE);
  });

  it("챗봇 닫기를 누르면 챗봇이 사라지고 포커스가 로고로 옮겨 간다", async () => {
    const user = userEvent.setup();
    renderWithLogo();

    await user.click(screen.getByRole("button", { name: "챗봇 닫기" }));

    expect(screen.queryByRole("button", { name: "천지문 챗봇" })).toBeNull();
    expect(document.activeElement).toBe(document.getElementById(SITE_LOGO_ID));
  });

  it("모바일에서 챗봇을 끌어 닫기 영역에 놓으면 챗봇이 사라진다", () => {
    setUpMobileLayout();
    renderWithLogo();
    const chatbotButton = screen.getByRole("button", { name: "천지문 챗봇" });

    fireEvent.pointerDown(chatbotButton, { ...TOUCH, clientX: 320, clientY: 740 });
    fireEvent.pointerMove(chatbotButton, { ...TOUCH, clientX: 300, clientY: 744 });
    fireEvent.pointerMove(chatbotButton, { ...TOUCH, clientX: 178, clientY: 748 });
    fireEvent.pointerUp(chatbotButton, { ...TOUCH, clientX: 178, clientY: 748 });

    expect(screen.queryByRole("button", { name: "천지문 챗봇" })).toBeNull();
  });

  it("모바일에서 챗봇을 끌어 다른 곳에 놓으면 그 자리에 머물고 누르기로 보지 않는다", () => {
    setUpMobileLayout();
    renderWithLogo();
    const chatbotButton = screen.getByRole("button", { name: "천지문 챗봇" });

    fireEvent.pointerDown(chatbotButton, { ...TOUCH, clientX: 320, clientY: 740 });
    fireEvent.pointerMove(chatbotButton, { ...TOUCH, clientX: 300, clientY: 300 });
    fireEvent.pointerUp(chatbotButton, { ...TOUCH, clientX: 300, clientY: 300 });
    fireEvent.click(chatbotButton);

    // 옮긴 자리 값은 [라벨 + 챗봇] 묶음에만 붙고, 맨 위로 버튼이 있는 바깥 묶음(fixed)에는 붙지 않는다
    const chatbotGroup = chatbotButton.parentElement?.parentElement;
    expect(chatbotGroup?.style.getPropertyValue("--drag-x")).toBe("-20px");
    expect(chatbotGroup?.style.getPropertyValue("--drag-y")).toBe("-440px");
    expect(chatbotButton.closest<HTMLElement>(".fixed")?.style.getPropertyValue("--drag-x")).toBe("");
    expect(screen.queryByRole("status")?.textContent ?? "").toBe("");
  });

  it("모바일 첫 화면에서는 챗봇 묶음을 숨기고, 첫 화면 높이의 절반을 넘게 내리면 보인다", () => {
    vi.stubGlobal("innerHeight", 800);
    vi.stubGlobal("scrollY", 0);
    renderWithLogo();
    const group = screen.getByRole("button", { name: FLOATING_ACTIONS.chatbot.label }).closest(".fixed");

    expect(group?.classList.contains("max-lg:invisible")).toBe(true);

    vi.stubGlobal("scrollY", 401);
    act(() => {
      window.dispatchEvent(new Event("scroll"));
    });

    expect(group?.classList.contains("max-lg:invisible")).toBe(false);
  });
});
