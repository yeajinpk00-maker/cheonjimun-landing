"use client";

// 헤더 CTA — `/event`에서는 같은 페이지의 신청 폼(#apply)으로 보내고, 그 밖에서는 앱 받기 선택 창(스토어 고르기)을 연다 (SPEC 5장)
// 현재 경로(usePathname)는 클라이언트 훅이라 이 링크만 클라이언트 컴포넌트로 분리한다
import { usePathname } from "next/navigation";

import { AppDownloadMenu } from "@/components/ui/AppDownloadMenu";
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
  // 화면 오른쪽 끝 버튼이라 팝오버를 오른쪽 끝에 맞춘다
  return <AppDownloadMenu label={HEADER_CTA.app.label} align="end" />;
}
