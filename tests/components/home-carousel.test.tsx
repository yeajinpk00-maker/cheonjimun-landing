// @vitest-environment jsdom
// 첫 화면 캐러셀 동작 테스트 — 버튼·키보드·점(tab)으로 장을 넘기고, 안 보이는 장이 inert인지, 처음 한 번의 넘김 안내가 언제 보이는지 확인한다 (SPEC 8장 캐러셀 동작)
import { act, cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";

import { HomeCarousel } from "@/components/home/HomeCarousel";

const SLIDES = [
  { id: "service", name: "서비스 소개", tabLabel: "서비스 소개", content: <a href="#features">첫째 장 링크</a> },
  {
    id: "challenge",
    name: "7일 발자국 챌린지",
    tabLabel: "진행 중 이벤트",
    content: <a href="/event">둘째 장 링크</a>,
  },
];

const SWIPE_GUIDE_LABEL = "← 밀어서 진행 중 이벤트 보기";

// 안내가 보이는 시간(2.6초)보다 넉넉히 기다린다
const AFTER_GUIDE_MS = 3000;

// jsdom에는 IntersectionObserver가 없어, 캐러셀이 화면에 들어오는 때를 테스트가 정한다
let enterView: () => void = () => {};

function stubIntersectionObserver() {
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: IntersectionObserverCallback) {
        enterView = () =>
          act(() => callback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
      }
      observe() {}
      disconnect() {}
    },
  );
}

function renderCarousel() {
  render(
    <HomeCarousel
      label="소개 캐러셀"
      tabListLabel="첫 화면 장 고르기"
      slides={SLIDES}
      previousLabel="이전 장 보기"
      nextLabel="다음 장 보기"
      swipeGuideLabel={SWIPE_GUIDE_LABEL}
      swipeGuideScreenReaderText="옆으로 넘기면 진행 중 이벤트를 볼 수 있어요"
    />,
  );
}

// 안 보이는 장은 aria-hidden이라 접근 가능한 이름이 계산되지 않으므로, 숨은 요소까지 찾은 뒤 aria-label로 고른다
function getSlide(position: number): HTMLElement {
  const slide = screen
    .getAllByRole("group", { hidden: true })
    .find((element) => element.getAttribute("aria-label") === `${position} / ${SLIDES.length}`);
  if (!slide) {
    throw new Error(`${position}번째 장을 찾지 못했어요.`);
  }
  return slide;
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("HomeCarousel", () => {
  it("다음 버튼을 누르면 2장이 보이고 1장은 inert가 된다", async () => {
    const user = userEvent.setup();
    renderCarousel();

    await user.click(screen.getByRole("button", { name: "다음 장 보기" }));

    expect(getSlide(2).hasAttribute("inert")).toBe(false);
    expect(getSlide(1).hasAttribute("inert")).toBe(true);
  });

  it("캐러셀 안에서 → / ← 키로 장을 넘긴다", async () => {
    const user = userEvent.setup();
    renderCarousel();
    screen.getByRole("link", { name: "첫째 장 링크" }).focus();

    await user.keyboard("{ArrowRight}");
    expect(getSlide(2).hasAttribute("inert")).toBe(false);

    await user.keyboard("{ArrowLeft}");
    expect(getSlide(1).hasAttribute("inert")).toBe(false);
  });

  it("현재 장의 점 버튼에만 aria-current가 붙는다", async () => {
    const user = userEvent.setup();
    renderCarousel();
    const serviceDot = screen.getByRole("button", { name: "서비스 소개" });
    const challengeDot = screen.getByRole("button", { name: "7일 발자국 챌린지" });

    await user.click(challengeDot);

    expect(challengeDot.getAttribute("aria-current")).toBe("true");
    expect(serviceDot.hasAttribute("aria-current")).toBe(false);
  });

  it("장 위 점(tab)을 누르면 그 장으로 넘어가고 그 점만 aria-selected가 된다", async () => {
    const user = userEvent.setup();
    renderCarousel();

    await user.click(screen.getByRole("tab", { name: "진행 중 이벤트" }));

    expect(getSlide(2).hasAttribute("inert")).toBe(false);
    expect(screen.getByRole("tab", { name: "진행 중 이벤트" }).getAttribute("aria-selected")).toBe("true");
    expect(screen.getByRole("tab", { name: "서비스 소개" }).getAttribute("aria-selected")).toBe("false");
  });

  it("장 위 점(tab)에서 → 키를 누르면 다음 장으로 넘어가고 포커스가 새 점으로 옮겨 간다", async () => {
    const user = userEvent.setup();
    renderCarousel();
    screen.getByRole("tab", { name: "서비스 소개" }).focus();

    await user.keyboard("{ArrowRight}");

    expect(getSlide(2).hasAttribute("inert")).toBe(false);
    expect(document.activeElement).toBe(screen.getByRole("tab", { name: "진행 중 이벤트" }));
  });

  it("장 위 점 표시는 이름 있는 tablist이고 지금 장 점만 Tab 순서에 있다", () => {
    renderCarousel();

    expect(screen.getByRole("tablist", { name: "첫 화면 장 고르기" })).toBeTruthy();
    expect(screen.getByRole("tab", { name: "서비스 소개" }).tabIndex).toBe(0);
    expect(screen.getByRole("tab", { name: "진행 중 이벤트" }).tabIndex).toBe(-1);
  });

  it("넘김 안내 문구가 화면에 들어오면 보이고 일정 시간 뒤 사라진다", () => {
    vi.useFakeTimers();
    stubIntersectionObserver();
    renderCarousel();

    enterView();
    expect(screen.queryByText(SWIPE_GUIDE_LABEL)).not.toBeNull();

    act(() => vi.advanceTimersByTime(AFTER_GUIDE_MS));
    expect(screen.queryByText(SWIPE_GUIDE_LABEL)).toBeNull();
  });

  it("화면에 들어오기 전에 먼저 조작하면 넘김 안내가 나오지 않는다", async () => {
    const user = userEvent.setup();
    stubIntersectionObserver();
    renderCarousel();

    await user.click(screen.getByRole("tab", { name: "진행 중 이벤트" }));
    enterView();

    expect(screen.queryByText(SWIPE_GUIDE_LABEL)).toBeNull();
  });

  it("넘김 안내 도중에 조작하면 안내가 바로 사라진다", async () => {
    const user = userEvent.setup();
    stubIntersectionObserver();
    renderCarousel();

    enterView();
    await user.click(screen.getByRole("tab", { name: "진행 중 이벤트" }));

    expect(screen.queryByText(SWIPE_GUIDE_LABEL)).toBeNull();
  });
});
