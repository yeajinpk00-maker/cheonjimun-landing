"use client";

// 본문 바로가기 — 페이지 첫 Tab에 잡히는 링크. 평소에는 숨기고(sr-only) 포커스를 받으면 화면 왼쪽 위, 헤더 위에 보인다 (STYLE_GUIDE 7장)
// 해시 이동만으로는 브라우저마다 포커스가 본문으로 옮겨 가지 않을 수 있어, 누르면 <main>에 직접 포커스를 준다
import { SKIP_LINK } from "@/content/site";

export function SkipLink() {
  function handleSkipLinkClick() {
    document.getElementById(SKIP_LINK.targetId)?.focus();
  }

  return (
    <a
      href={`#${SKIP_LINK.targetId}`}
      onClick={handleSkipLinkClick}
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-label focus:text-primary focus:shadow-card"
    >
      {SKIP_LINK.label}
    </a>
  );
}
