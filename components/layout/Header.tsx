// 모든 페이지 상단 — 로고, 메뉴(768px 이상), 챌린지 CTA. 현재 경로에 따라 달라지는 메뉴 표시·CTA 주소만 클라이언트 컴포넌트가 맡는다
import Link from "next/link";

import { HeaderCtaLink } from "@/components/layout/HeaderCtaLink";
import { NavigationLink } from "@/components/layout/NavigationLink";
import { Container } from "@/components/ui/Container";
import { NAVIGATION_ITEMS, SITE_NAME } from "@/content/site";

export function Header() {
  return (
    <header className="border-b border-line">
      <Container className="flex items-center justify-between gap-4 py-3">
        <Link href="/" className="text-title-2 font-extrabold text-ink">
          {SITE_NAME}
        </Link>
        <div className="flex items-center gap-8">
          {/* 메뉴가 2개뿐이라 모바일은 햄버거 없이 숨기고 푸터 링크로 이동한다 (STYLE_GUIDE 4장) */}
          <nav aria-label="주요 메뉴" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {NAVIGATION_ITEMS.map((item) => (
                <li key={item.href}>
                  <NavigationLink href={item.href}>{item.label}</NavigationLink>
                </li>
              ))}
            </ul>
          </nav>
          <HeaderCtaLink />
        </div>
      </Container>
    </header>
  );
}
