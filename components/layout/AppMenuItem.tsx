// 앱 메뉴 상위 항목 하나 — 상위 메뉴(홈은 링크, 나머지는 버튼)와 그 바로 아래 열에 놓이는 하위 메뉴 목록 (STYLE_GUIDE 6장)
// 하위 목록을 상위 항목 안에 두어 열이 저절로 맞고, Tab 순서도 "상위 → 그 하위 → 다음 상위"가 된다
import Link from "next/link";
import type { PointerEvent } from "react";

import { MENU_PANEL_VISIBILITY_CLASS_NAMES } from "@/components/layout/app-menu-class-names";
import type { AppMenuItem as AppMenuItemContent } from "@/content/site";
import { cn } from "@/lib/utils/cn";

// 상위·하위 메뉴의 좌우 여백(데스크톱 12)을 같게 두어 두 글자가 같은 세로선에서 시작한다
const TOP_ITEM_CLASS_NAME = "flex cursor-pointer rounded-full px-1.5 py-2 text-label whitespace-nowrap md:px-3";

type AppMenuItemProps = {
  item: AppMenuItemContent;
  isCurrent: boolean;
  isMenuOpen: boolean;
  isActive: boolean;
  registerTopItem: (element: HTMLElement | null) => void;
  onPointerEnter: (event: PointerEvent) => void;
  onFocus: () => void;
  onUnavailableSelect: () => void;
};

export function AppMenuItem({
  item,
  isCurrent,
  isMenuOpen,
  isActive,
  registerTopItem,
  onPointerEnter,
  onFocus,
  onUnavailableSelect,
}: AppMenuItemProps) {
  const subMenuId = `app-menu-${item.id}`;
  const hasSubItems = item.subItems.length > 0;
  const topItemClassName = cn(
    TOP_ITEM_CLASS_NAME,
    isCurrent
      ? "bg-primary-soft text-primary"
      : cn(
          "text-ink-sub transition-colors duration-150 hover:bg-surface hover:text-ink",
          isActive && "bg-surface text-ink",
        ),
  );

  return (
    // 데스크톱은 헤더 높이를 꽉 채워, 하위 목록이 헤더 바로 아래에서 시작하고 마우스가 지나는 길이 끊기지 않게 한다
    <li className="flex shrink-0 lg:h-full lg:flex-col" onPointerEnter={onPointerEnter}>
      <div className="flex items-center lg:flex-1">
        {item.href ? (
          <Link
            ref={registerTopItem}
            href={item.href}
            aria-current={isCurrent ? "page" : undefined}
            className={topItemClassName}
            onFocus={onFocus}
          >
            {item.label}
          </Link>
        ) : (
          <button
            ref={registerTopItem}
            type="button"
            aria-expanded={hasSubItems ? isMenuOpen : undefined}
            aria-controls={hasSubItems ? subMenuId : undefined}
            className={topItemClassName}
            onFocus={onFocus}
            onClick={onUnavailableSelect}
          >
            {item.label}
          </button>
        )}
      </div>
      {hasSubItems && (
        // 높이 0인 칸이라 헤더 높이는 그대로지만 폭은 차지해, 하위 메뉴가 상위 메뉴보다 넓으면 이 열이 함께 넓어진다(옆 열과 겹치지 않음).
        // 닫혀 있을 때는 invisible이라 Tab 순서에서도 빠진다. 1024 미만은 펼침 메뉴가 없다
        <div className="hidden h-0 lg:block">
          <ul
            id={subMenuId}
            aria-label={item.label}
            className={cn(
              "flex flex-col py-4 transition duration-150 ease-out",
              isMenuOpen ? MENU_PANEL_VISIBILITY_CLASS_NAMES.open : MENU_PANEL_VISIBILITY_CLASS_NAMES.closed,
            )}
          >
            {item.subItems.map((subItem) => (
              <li key={subItem.id}>
                <button
                  type="button"
                  className="block w-full cursor-pointer rounded-md px-3 py-2 text-left text-label whitespace-nowrap text-ink-sub transition-colors duration-150 hover:bg-surface hover:text-primary focus-visible:bg-surface focus-visible:text-primary"
                  onClick={onUnavailableSelect}
                >
                  {subItem.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}
