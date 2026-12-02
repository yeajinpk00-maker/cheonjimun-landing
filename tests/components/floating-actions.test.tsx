// @vitest-environment jsdom
// 플로팅 챗봇 테스트 — 누르면 "준비 중" 안내가 뜨고, 닫으면 챗봇이 사라지며 포커스가 문서 처음(로고)으로 옮겨 가는지,
// 모바일에서 길게 눌러 끌어 닫기 영역에 놓으면 사라지는지 확인한다 (SPEC 5장)
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Link from "next/link";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FloatingActions } from "@/components/layout/FloatingActions";
import { SITE_LOGO_ID, UNAVAILABLE_MENU_NOTICE } from "@/content/site";
import { LONG_PRESS_DELAY_MS } from "@/hooks/use-drag-to-dismiss";

// 맨 위로 버튼이 없는 `/event`에 있는 것으로 둔다
vi.mock("next/navigation", () => ({ usePathname: () => "/event" }));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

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

  it("모바일에서 챗봇을 길게 눌러 끌어 닫기 영역에 놓으면 챗봇이 사라진다", () => {
    // 모바일 폭으로 두고, jsdom은 배치를 계산하지 않아 닫기 영역(화면 아래 가운데)의 위치를 정해 준다
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: true, media: query }));
    const dropZoneRect = { left: 150, right: 206, top: 720, bottom: 776 };
    vi.spyOn(HTMLElement.prototype, "getBoundingClientRect").mockReturnValue(
      DOMRect.fromRect({
        x: dropZoneRect.left,
        y: dropZoneRect.top,
        width: dropZoneRect.right - dropZoneRect.left,
        height: dropZoneRect.bottom - dropZoneRect.top,
      }),
    );
    vi.useFakeTimers();
    renderWithLogo();
    const chatbotButton = screen.getByRole("button", { name: "천지문 챗봇" });

    fireEvent.pointerDown(chatbotButton, { pointerId: 1, button: 0, clientX: 320, clientY: 740 });
    act(() => vi.advanceTimersByTime(LONG_PRESS_DELAY_MS));
    fireEvent.pointerMove(chatbotButton, { pointerId: 1, clientX: 178, clientY: 748 });
    fireEvent.pointerUp(chatbotButton, { pointerId: 1, clientX: 178, clientY: 748 });

    expect(screen.queryByRole("button", { name: "천지문 챗봇" })).toBeNull();
  });
});
