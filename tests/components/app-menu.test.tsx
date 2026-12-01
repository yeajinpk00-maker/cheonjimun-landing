// @vitest-environment jsdom
// 헤더 펼침 메뉴 테스트 — 포커스로 열리고, Esc로 닫히며 포커스가 상위 메뉴로 돌아오는지 확인한다 (SPEC 8장 헤더 펼침 메뉴)
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { AppMenu } from "@/components/layout/AppMenu";

// 실제 라우터 없이 `/`에 있는 것으로 둔다
vi.mock("next/navigation", () => ({ usePathname: () => "/" }));

// 펼침 메뉴는 데스크톱에서만 열리므로, jsdom에 없는 matchMedia를 데스크톱 폭으로 채운다
beforeEach(() => {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: true, media: query }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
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
});
