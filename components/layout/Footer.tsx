// 모든 페이지 하단 — 데모 고지, 두 페이지 링크(모바일 헤더에 메뉴가 없으므로), Google Play 링크
import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { APP_STORE_LINK, DEMO_NOTICE, NAVIGATION_ITEMS } from "@/content/site";

const FOOTER_LINK_CLASS_NAME = "text-body font-medium text-primary hover:underline";

export function Footer() {
  return (
    <footer className="border-t border-line">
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
            <li>
              <a
                href={APP_STORE_LINK.href}
                target="_blank"
                rel="noopener noreferrer"
                className={FOOTER_LINK_CLASS_NAME}
              >
                {APP_STORE_LINK.label}
                <span className="sr-only"> (새 탭에서 열림)</span>
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
