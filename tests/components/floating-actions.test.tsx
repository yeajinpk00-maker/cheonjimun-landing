// @vitest-environment jsdom
// 플로팅 챗봇 테스트 — 누르면 "준비 중" 안내가 뜨고, 닫으면 챗봇이 사라지며 포커스가 문서 처음(로고)으로 옮겨 가는지 확인한다 (SPEC 5장)
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Link from "next/link";
import { afterEach, describe, expect, it, vi } from "vitest";

import { FloatingActions } from "@/components/layout/FloatingActions";
import { SITE_LOGO_ID, UNAVAILABLE_MENU_NOTICE } from "@/content/site";

// 맨 위로 버튼이 없는 `/event`에 있는 것으로 둔다
vi.mock("next/navigation", () => ({ usePathname: () => "/event" }));

afterEach(cleanup);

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
});
