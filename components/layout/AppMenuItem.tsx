// 앱 메뉴 상위 항목 하나 — 상위 메뉴(홈은 링크, 나머지는 버튼)와 그 바로 아래 열에 놓이는 하위 메뉴 목록 (STYLE_GUIDE 6장)
// 하위 목록을 상위 항목 안에 두어 열이 저절로 맞고, Tab 순서도 "상위 → 그 하위 → 다음 상위"가 된다.
// 데스크톱 열은 같은 폭이라 상위·하위 글자를 모두 가운데 정렬한다.
// 1024 미만은 같은 하위 목록을 누른 메뉴 바로 아래 패널로 띄운다(눌러서 펼침, 본문을 밀지 않고 덮음)
import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import type { PointerEvent } from "react";

import { AppMenuFieldItem } from "@/components/layout/AppMenuFieldItem";
import { MENU_PANEL_VISIBILITY_CLASS_NAMES, SUB_ITEM_CLASS_NAME } from "@/components/layout/app-menu-class-names";
import type { AppMenuItem as AppMenuItemContent } from "@/content/site";
import type { MenuFieldSteps } from "@/hooks/use-menu-field-steps";
import { cn } from "@/lib/utils/cn";

// 모바일 터치 영역은 높이 44(글자 20 + 위아래 24)
const TOP_ITEM_CLASS_NAME =
  "flex cursor-pointer rounded-full px-1.5 py-2 text-label whitespace-nowrap max-lg:py-3 md:px-3";

// 모바일 패널 — 헤더(relative) 바로 아래, 가로 위치는 누른 메뉴의 왼쪽 끝(--mobile-panel-x, JS로 계산)
const MOBILE_PANEL_CLASS_NAME =
  "max-lg:absolute max-lg:top-full max-lg:left-(--mobile-panel-x) max-lg:w-48 max-lg:rounded-b-lg max-lg:border-t max-lg:border-line max-lg:bg-white max-lg:shadow-card";

// 패널이 화면 밖으로 나가면 화면 끝에서 이만큼 안쪽으로 붙인다
const MOBILE_PANEL_EDGE_GAP_PX = 8;

/** 패널 왼쪽 끝을 메뉴 항목 왼쪽 끝에 맞추되, 헤더 폭 안에 들어오게 당긴다 */
function placeMobilePanel(item: HTMLElement, panel: HTMLElement) {
  const container = panel.offsetParent;
  if (!container) {
    return;
  }
  const itemLeft = item.getBoundingClientRect().left - container.getBoundingClientRect().left;
  const maxLeft = container.clientWidth - panel.offsetWidth - MOBILE_PANEL_EDGE_GAP_PX;
  const left = Math.max(MOBILE_PANEL_EDGE_GAP_PX, Math.min(itemLeft, maxLeft));
  panel.style.setProperty("--mobile-panel-x", `${left}px`);
}

type AppMenuItemProps = {
  item: AppMenuItemContent;
  isCurrent: boolean;
  isMenuOpen: boolean;
  isActive: boolean;
  // 모바일 패널에 이 메뉴의 하위 목록이 펼쳐져 있는지
  isMobileOpen: boolean;
  registerTopItem: (element: HTMLElement | null) => void;
  // 탐색 분야의 학교급·학년 펼침 상태와 핸들러
  fieldSteps: MenuFieldSteps;
  onPointerEnter: (event: PointerEvent) => void;
  onFocus: () => void;
  onTopItemClick: () => void;
  onUnavailableSelect: () => void;
};

export function AppMenuItem({
  item,
  isCurrent,
  isMenuOpen,
  isActive,
  isMobileOpen,
  registerTopItem,
  fieldSteps,
  onPointerEnter,
  onFocus,
  onTopItemClick,
  onUnavailableSelect,
}: AppMenuItemProps) {
  const subMenuId = `app-menu-${item.id}`;
  const hasSubItems = item.subItems.length > 0;
  const itemRef = useRef<HTMLLIElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);

  // 그리기 전에 위치를 정해 패널이 다른 자리에서 한 번 보였다 옮겨지지 않게 한다. 화면 폭이 바뀌면(회전) 다시 잰다
  useLayoutEffect(() => {
    const itemElement = itemRef.current;
    const panel = mobilePanelRef.current;
    if (!isMobileOpen || !itemElement || !panel) {
      return;
    }
    const updatePosition = () => placeMobilePanel(itemElement, panel);
    updatePosition();
    window.addEventListener("resize", updatePosition);
    return () => window.removeEventListener("resize", updatePosition);
  }, [isMobileOpen]);
  const topItemClassName = cn(
    TOP_ITEM_CLASS_NAME,
    isCurrent
      ? "bg-primary-soft text-primary"
      : // 펼친 열은 배경 대신 글자색과 열 아래 막대로 표시해, 포커스 링과 겹쳐도 테두리가 두 겹으로 보이지 않는다
        cn(
          "transition-colors duration-150 hover:text-primary",
          isActive || isMobileOpen ? "text-primary" : "text-ink-sub",
        ),
  );

  return (
    // 데스크톱은 헤더 높이를 꽉 채워, 하위 목록이 헤더 바로 아래에서 시작하고 마우스가 지나는 길이 끊기지 않게 한다
    <li ref={itemRef} className="flex shrink-0 lg:h-full lg:flex-col" onPointerEnter={onPointerEnter}>
      <div className="relative flex items-center lg:flex-1 lg:justify-center">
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
            aria-expanded={hasSubItems ? isMenuOpen || isMobileOpen : undefined}
            aria-controls={hasSubItems ? subMenuId : undefined}
            className={topItemClassName}
            onFocus={onFocus}
            onClick={onTopItemClick}
          >
            {item.label}
          </button>
        )}
        {isActive && !isCurrent && (
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-0.5 bg-primary lg:block" />
        )}
      </div>
      {hasSubItems && (
        // 높이 0인 칸이라 헤더 높이는 그대로지만 폭은 차지해, 가장 넓은 하위 메뉴가 같은 폭 열의 기준이 된다(옆 열과 겹치지 않음).
        // 닫혀 있을 때는 invisible이라 Tab 순서에서도 빠진다. 1024 미만은 눌러서 연 메뉴 것만 패널로 보인다
        <div
          ref={mobilePanelRef}
          className={cn("lg:block lg:h-0", isMobileOpen ? "block" : "hidden", MOBILE_PANEL_CLASS_NAME)}
        >
          <ul
            id={subMenuId}
            aria-label={item.label}
            className={cn(
              "flex flex-col py-4 transition duration-150 ease-out max-lg:py-2",
              isMenuOpen ? MENU_PANEL_VISIBILITY_CLASS_NAMES.open : MENU_PANEL_VISIBILITY_CLASS_NAMES.closed,
            )}
          >
            {item.subItems.map((subItem) => (
              <li key={subItem.id}>
                {subItem.hasGradeSteps ? (
                  <AppMenuFieldItem field={subItem} steps={fieldSteps} onUnavailableSelect={onUnavailableSelect} />
                ) : (
                  <button
                    type="button"
                    className={cn(SUB_ITEM_CLASS_NAME, "text-ink-sub")}
                    onClick={onUnavailableSelect}
                  >
                    {subItem.label}
                  </button>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </li>
  );
}
