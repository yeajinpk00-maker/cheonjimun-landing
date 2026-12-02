// @vitest-environment jsdom
// 헤더 펼침 메뉴 테스트 — 포커스로 열리고, Esc로 닫히며 포커스가 상위 메뉴로 돌아오고, 탐색 분야의 학교급·학년이 클릭·마우스 머묾으로 펼쳐지는지 확인한다 (SPEC 8장 헤더 펼침 메뉴)
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AppMenu } from "@/components/layout/AppMenu";
import { HOVER_INTENT_DELAY_MS } from "@/hooks/use-menu-field-steps";

// 실제 라우터 없이 `/`에 있는 것으로 둔다
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

// 펼침 메뉴는 데스크톱에서만 열리므로, jsdom에 없는 matchMedia를 데스크톱 폭으로 채운다
beforeEach(() => {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: true, media: query }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

function renderMenu() {
  render(<AppMenu onUnavailableSelect={() => {}} />);
}

describe("AppMenu", () => {
  it("상위 메뉴에 포커스가 오면 패널이 열리고 aria-expanded가 true가 된다", async () => {
    const user = userEvent.setup();
    renderMenu();
    const journeyButton = screen.getByRole("button", { name: "나의 여정" });
    expect(journeyButton.getAttribute("aria-expanded")).toBe("false");

    // 홈 링크 → 나의 여정 순서로 Tab
    await user.tab();
    await user.tab();

    expect(journeyButton).toBe(document.activeElement);
    expect(journeyButton.getAttribute("aria-expanded")).toBe("true");
  });

  it("Esc를 누르면 패널이 닫히고 포커스가 상위 메뉴로 돌아온다", async () => {
    const user = userEvent.setup();
    renderMenu();
    const journeyButton = screen.getByRole("button", { name: "나의 여정" });

    // 나의 여정 → 하위 첫 메뉴 "나의 숲"까지 Tab
    await user.tab();
    await user.tab();
    await user.tab();
    expect(screen.getByRole("button", { name: "나의 숲" })).toBe(document.activeElement);

    await user.keyboard("{Escape}");

    expect(journeyButton.getAttribute("aria-expanded")).toBe("false");
    expect(journeyButton).toBe(document.activeElement);
  });

  it("탐색 분야 → 학교급을 누르면 그 아래 학년 버튼이 보이고 두 버튼의 aria-expanded가 true가 된다", async () => {
    const user = userEvent.setup();
    renderMenu();
    // 접힌 단계는 hidden이라 처음에는 학년 버튼이 없다
    expect(screen.queryByRole("button", { name: "중2" })).toBeNull();

    const humanitiesButton = screen.getByRole("button", { name: "인문" });
    await user.click(humanitiesButton);
    const middleSchoolButton = screen.getByRole("button", { name: "중학교" });
    await user.click(middleSchoolButton);

    expect(screen.getByRole("button", { name: "중2" })).toBeDefined();
    expect(humanitiesButton.getAttribute("aria-expanded")).toBe("true");
    expect(middleSchoolButton.getAttribute("aria-expanded")).toBe("true");
  });

  it("탐색 분야에 마우스를 지연 시간만큼 올려 두면 학교급이 펼쳐지고, 그 전에는 펼쳐지지 않는다", () => {
    vi.useFakeTimers();
    renderMenu();
    const humanitiesButton = screen.getByRole("button", { name: "인문" });

    // 실제로 움직인 마우스(이동량 있음)만 머묾으로 센다
    fireEvent.pointerMove(humanitiesButton, { pointerType: "mouse", movementX: 1 });
    act(() => vi.advanceTimersByTime(HOVER_INTENT_DELAY_MS - 1));
    expect(humanitiesButton.getAttribute("aria-expanded")).toBe("false");

    act(() => vi.advanceTimersByTime(1));
    expect(humanitiesButton.getAttribute("aria-expanded")).toBe("true");
    expect(screen.getByRole("button", { name: "중학교" })).toBeDefined();
  });
});
