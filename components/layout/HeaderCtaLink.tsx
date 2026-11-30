"use client";

// 헤더 CTA — `/event`에서는 자기 자신 대신 같은 페이지의 신청 폼(#apply)으로 보낸다 (SPEC 5장)
// 현재 경로(usePathname)는 클라이언트 훅이라 이 링크만 클라이언트 컴포넌트로 분리한다
import { usePathname } from "next/navigation";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { APPLY_SECTION_ID } from "@/content/event";
import { HEADER_CTA } from "@/content/site";

export function HeaderCtaLink() {
  const pathname = usePathname();
  const href = pathname === HEADER_CTA.href ? `#${APPLY_SECTION_ID}` : HEADER_CTA.href;

  return <ButtonLink href={href}>{HEADER_CTA.label}</ButtonLink>;
}
