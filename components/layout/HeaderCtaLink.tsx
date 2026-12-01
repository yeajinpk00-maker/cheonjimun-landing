"use client";

// 헤더 CTA — `/event`에서는 같은 페이지의 신청 폼(#apply)으로, 그 밖에서는 앱(Google Play)으로 보낸다 (SPEC 5장)
// 현재 경로(usePathname)는 클라이언트 훅이라 이 링크만 클라이언트 컴포넌트로 분리한다
import { usePathname } from "next/navigation";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { APPLY_SECTION_ID } from "@/content/event";
import { EVENT_PATH, HEADER_CTA } from "@/content/site";

export function HeaderCtaLink() {
  if (usePathname() === EVENT_PATH) {
    return (
      <ButtonLink href={`#${APPLY_SECTION_ID}`} shape="pill">
        {HEADER_CTA.apply.label}
      </ButtonLink>
    );
  }
  return (
    <ButtonLink href={HEADER_CTA.app.href} shape="pill" isExternal>
      {HEADER_CTA.app.label}
    </ButtonLink>
  );
}
