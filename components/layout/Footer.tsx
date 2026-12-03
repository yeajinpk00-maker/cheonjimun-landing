// 모든 페이지 하단 — 데모 고지, 두 페이지 링크(헤더 앱 메뉴는 표시용이므로), 스토어 링크 2개(Google Play·App Store, 선택 창 없이 바로)
// `/`의 화면 단위 스크롤 고정 구간에서는 마지막에 푸터 아래 끝으로 멈춘다(그 밖에서는 효과 없음, STYLE_GUIDE 4장)
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { APP_STORES, DEMO_NOTICE, NAVIGATION_ITEMS, NEW_TAB_NOTICE } from "@/content/site";

const FOOTER_LINK_CLASS_NAME = "text-body font-medium text-primary hover:underline";

export function Footer() {
  return (
    <footer className="border-t border-line snap-screen:snap-end">
      <Container className="flex flex-col gap-4 py-10 md:flex-row md:items-center md:justify-between">
        <p className="text-caption text-ink-sub">{DEMO_NOTICE}</p>
        <nav aria-label="하단 메뉴">
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAVIGATION_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={FOOTER_LINK_CLASS_NAME}>
                  {item.label}
                </Link>
              </li>
            ))}
            {APP_STORES.map((store) => (
              <li key={store.id}>
                <a href={store.href} target="_blank" rel="noopener noreferrer" className={FOOTER_LINK_CLASS_NAME}>
                  {store.label}
                  <span className="sr-only"> {NEW_TAB_NOTICE}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
