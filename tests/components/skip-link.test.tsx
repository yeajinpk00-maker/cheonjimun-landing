// @vitest-environment jsdom
// 본문 바로가기 테스트 — 첫 Tab에 링크가 잡히고, 누르면 포커스가 <main>으로 옮겨 가는지 확인한다
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { SkipLink } from "@/components/layout/SkipLink";
import { SKIP_LINK } from "@/content/site";

// layout과 같은 순서: 바로가기 → 헤더 → 본문
function renderPage() {
  render(
    <>
      <SkipLink />
      <button type="button">헤더 메뉴</button>
      <main id={SKIP_LINK.targetId} tabIndex={-1}>
        <button type="button">본문 버튼</button>
      </main>
    </>,
  );
}

afterEach(() => {
  cleanup();
});

describe("SkipLink", () => {
  it("첫 Tab에 본문 바로가기 링크가 잡힌다", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.tab();

    expect(document.activeElement).toBe(screen.getByRole("link", { name: "본문 바로가기" }));
  });

  it("본문 바로가기를 누르면 포커스가 main으로 이동한다", async () => {
    const user = userEvent.setup();
    renderPage();

    await user.tab();
    await user.keyboard("{Enter}");

    expect(document.activeElement).toBe(screen.getByRole("main"));
  });
});
