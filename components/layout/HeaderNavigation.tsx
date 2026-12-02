"use client";

// 헤더의 누를 수 있는 영역 — 앱 메뉴, 보조 링크, CTA 자리와 둘이 함께 쓰는 "준비 중" 안내 (SPEC 5장)
import type { ReactNode } from "react";

import { AppMenu } from "@/components/layout/AppMenu";
import { HeaderUtilityLinks } from "@/components/layout/HeaderUtilityLinks";
import { NoticeToast } from "@/components/ui/NoticeToast";
import { UNAVAILABLE_MENU_NOTICE } from "@/content/site";
import { useTemporaryNotice } from "@/hooks/use-temporary-notice";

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
      <NoticeToast message={message} />
    </>
  );
}
