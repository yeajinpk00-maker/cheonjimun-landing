"use client";

// 헤더의 앱 메뉴 6개 — 앱 하단 메뉴를 보여주는 표시용이라 누를 수 없다(aria-disabled, 클릭 동작 없음) (SPEC 5장)
// `/`에서만 "홈"을 현재 페이지로 표시하며, 현재 경로(usePathname)는 클라이언트 훅이라 이 목록만 클라이언트 컴포넌트로 둔다
import { usePathname } from "next/navigation";

import { APP_MENU, HOME_PATH } from "@/content/site";
import { cn } from "@/lib/utils/cn";

type AppMenuProps = {
  className?: string;
};

export function AppMenu({ className }: AppMenuProps) {
  const isHomePage = usePathname() === HOME_PATH;

  return (
    <ul aria-label={APP_MENU.label} className={cn("flex items-center justify-between md:gap-1", className)}>
      {APP_MENU.items.map((item) => {
        const isCurrent = isHomePage && item.id === APP_MENU.currentItemId;
        return (
          <li key={item.id}>
            {/* 누를 수 없는 버튼이라 hover 반응 없이 기본 커서를 쓴다 */}
            <button
              type="button"
              aria-disabled="true"
              aria-current={isCurrent ? "page" : undefined}
              className={cn(
                "cursor-default rounded-full px-3 py-2 text-label lg:px-4",
                isCurrent ? "bg-primary-soft text-primary" : "text-ink-sub",
              )}
            >
              {item.label}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
