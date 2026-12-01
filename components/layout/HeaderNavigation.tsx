"use client";

// 헤더의 누를 수 있는 영역 — 앱 메뉴, 보조 링크, CTA 자리와 둘이 함께 쓰는 "준비 중" 안내 (SPEC 5장)
// 안내 영역(role="status")은 항상 문서에 두고 글자만 바꿔야 화면 낭독기가 새 안내를 읽는다
import type { ReactNode } from "react";

import { AppMenu } from "@/components/layout/AppMenu";
import { HeaderUtilityLinks } from "@/components/layout/HeaderUtilityLinks";
import { UNAVAILABLE_MENU_NOTICE } from "@/content/site";
import { useTemporaryNotice } from "@/hooks/use-temporary-notice";
import { cn } from "@/lib/utils/cn";

type HeaderNavigationProps = {
  /** 보조 링크 오른쪽에 놓을 CTA (경로에 따라 바뀌는 HeaderCtaLink) */
  cta: ReactNode;
};

export function HeaderNavigation({ cta }: HeaderNavigationProps) {
  const { message, showNotice } = useTemporaryNotice();

  function handleUnavailableSelect() {
    showNotice(UNAVAILABLE_MENU_NOTICE);
  }

  return (
    <>
      <AppMenu
        onUnavailableSelect={handleUnavailableSelect}
        className="order-last w-full md:order-none md:w-auto lg:self-stretch lg:justify-self-center"
      />
      <div className="flex items-center gap-4 lg:justify-self-end">
        <HeaderUtilityLinks onUnavailableSelect={handleUnavailableSelect} className="hidden 2xl:flex" />
        {cta}
      </div>
      <p
        role="status"
        className={cn(
          "pointer-events-none fixed bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-label whitespace-nowrap text-white transition-opacity duration-150 ease-out",
          message ? "opacity-100" : "opacity-0",
        )}
      >
        {message}
      </p>
    </>
  );
}
