// @vitest-environment jsdom
// 앱 받기 선택 창 테스트 — 열기·닫기(Esc, 바깥 누름, Tab 이탈), aria-expanded, 두 스토어 링크, 바텀시트 포커스 가두기·스크롤 잠금 (SPEC 5장)
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { AppDownloadMenu } from "@/components/ui/AppDownloadMenu";
import { APP_DOWNLOAD_MENU, APP_STORES } from "@/content/site";

const TRIGGER_LABEL = "앱 받기";

// jsdom에는 matchMedia가 없어, 768 이상(팝오버)인지 미만(바텀시트)인지를 정해 채운다
function stubViewport(isPopoverWidth: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: isPopoverWidth, media: query }));
}

function getTrigger(name = TRIGGER_LABEL) {
  return screen.getByRole("button", { name: new RegExp(name) });
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("AppDownloadMenu", () => {
  it("버튼을 누르면 두 스토어 링크가 새 탭 링크로 열리고 aria-expanded가 true, 첫 항목에 포커스가 간다", async () => {
    stubViewport(true);
    const user = userEvent.setup();
    render(<AppDownloadMenu label={TRIGGER_LABEL} />);
    expect(getTrigger().getAttribute("aria-expanded")).toBe("false");

    await user.click(getTrigger());

    expect(getTrigger().getAttribute("aria-expanded")).toBe("true");
    for (const store of APP_STORES) {
      const link = screen.getByRole("link", { name: new RegExp(store.label) });
      expect(link.getAttribute("href")).toBe(store.href);
      expect(link.getAttribute("target")).toBe("_blank");
      expect(link.getAttribute("rel")).toBe("noopener noreferrer");
    }
    expect(document.activeElement).toBe(screen.getByRole("link", { name: new RegExp(APP_STORES[0].label) }));
  });

  it("Esc를 누르면 닫히고 포커스가 버튼으로 돌아간다", async () => {
    stubViewport(true);
    const user = userEvent.setup();
    render(<AppDownloadMenu label={TRIGGER_LABEL} />);

    await user.click(getTrigger());
    await user.keyboard("{Escape}");

    expect(getTrigger().getAttribute("aria-expanded")).toBe("false");
    expect(screen.queryByRole("link")).toBeNull();
    expect(document.activeElement).toBe(getTrigger());
  });

  it("바깥을 누르면 닫히고 포커스가 버튼으로 돌아간다", async () => {
    stubViewport(true);
    const user = userEvent.setup();
    render(<AppDownloadMenu label={TRIGGER_LABEL} />);

    await user.click(getTrigger());
    await user.click(document.body);

    expect(getTrigger().getAttribute("aria-expanded")).toBe("false");
    await waitFor(() => expect(document.activeElement).toBe(getTrigger()));
  });

  it("팝오버는 포커스를 가두지 않아 Tab으로 밖으로 나가면 닫힌다", async () => {
    stubViewport(true);
    const user = userEvent.setup();
    render(
      <>
        <AppDownloadMenu label={TRIGGER_LABEL} />
        <button type="button">다음 요소</button>
      </>,
    );

    await user.click(getTrigger());
    await user.tab();
    await user.tab();

    expect(document.activeElement).toBe(screen.getByRole("button", { name: "다음 요소" }));
    expect(getTrigger().getAttribute("aria-expanded")).toBe("false");
  });

  it("768 미만은 바텀시트(aria-modal 대화상자)로 열려 Tab이 시트 안에서 돌고, 열린 동안 배경 스크롤을 잠근다", async () => {
    stubViewport(false);
    const user = userEvent.setup();
    render(<AppDownloadMenu label={TRIGGER_LABEL} />);

    await user.click(getTrigger());

    const dialog = screen.getByRole("dialog", { name: APP_DOWNLOAD_MENU.title });
    expect(dialog.getAttribute("aria-modal")).toBe("true");
    expect(document.documentElement.hasAttribute("data-scroll-locked")).toBe(true);
    // 첫 링크 → 둘째 링크 → 닫기 → 다시 첫 링크
    await user.tab();
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("button", { name: APP_DOWNLOAD_MENU.closeLabel }));
    await user.tab();
    expect(document.activeElement).toBe(screen.getByRole("link", { name: new RegExp(APP_STORES[0].label) }));

    await user.click(screen.getByRole("button", { name: APP_DOWNLOAD_MENU.closeLabel }));

    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.documentElement.hasAttribute("data-scroll-locked")).toBe(false);
    expect(document.activeElement).toBe(getTrigger());
  });

  it("선택 창은 한 번에 하나만 열린다", async () => {
    stubViewport(true);
    const user = userEvent.setup();
    render(
      <>
        <AppDownloadMenu label="첫째 버튼" />
        <AppDownloadMenu label="둘째 버튼" />
      </>,
    );

    await user.click(getTrigger("첫째 버튼"));
    await user.click(getTrigger("둘째 버튼"));

    expect(getTrigger("첫째 버튼").getAttribute("aria-expanded")).toBe("false");
    expect(getTrigger("둘째 버튼").getAttribute("aria-expanded")).toBe("true");
    expect(screen.getAllByRole("link", { name: new RegExp(APP_STORES[0].label) })).toHaveLength(1);
  });
});
