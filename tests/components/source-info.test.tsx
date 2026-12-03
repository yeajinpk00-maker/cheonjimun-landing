// @vitest-environment jsdom
// 출처 ⓘ 테스트 — 아이콘 버튼을 누르면 출처 말풍선(새 탭 기사 링크)이 열리고 aria-expanded가 true가 되는지 확인한다 (SPEC 3장)
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";

import { SourceInfo } from "@/components/ui/SourceInfo";
import { SERVICE_SLIDE } from "@/content/home";

const { source } = SERVICE_SLIDE;

afterEach(() => {
  cleanup();
});

describe("SourceInfo", () => {
  it("ⓘ 버튼을 누르면 출처 기사 링크가 보이고 aria-expanded가 true가 된다", async () => {
    const user = userEvent.setup();
    render(<SourceInfo label={source.label} buttonLabel={source.buttonLabel} source={source.reference} />);
    const button = screen.getByRole("button", { name: source.buttonLabel });

    await user.click(button);

    const link = screen.getByRole("link", { name: new RegExp(source.reference.title) });
    expect(link.getAttribute("href")).toBe(source.reference.href);
    expect(link.getAttribute("target")).toBe("_blank");
    expect(button.getAttribute("aria-expanded")).toBe("true");
  });
});
