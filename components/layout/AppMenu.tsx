"use client";

// 헤더의 앱 메뉴 7개와 데스크톱 펼침 패널 — "홈"만 `/`로 이동하고, 나머지 상위·하위 메뉴는 준비 중 안내를 띄운다 (SPEC 5장)
// 현재 경로(usePathname)와 열림 상태가 필요해 클라이언트 컴포넌트로 둔다
import { usePathname } from "next/navigation";

import { AppMenuItem } from "@/components/layout/AppMenuItem";
import { MENU_PANEL_VISIBILITY_CLASS_NAMES } from "@/components/layout/app-menu-class-names";
import { APP_MENU, HOME_PATH } from "@/content/site";
import { useAppMenu } from "@/hooks/use-app-menu";
import { cn } from "@/lib/utils/cn";

// 펼친 단계만큼 패널 배경을 늘린다(헤더 안에 겹쳐 띄워 아래 화면은 밀리지 않는다).
// 기본 = 가장 긴 하위 목록(탐색 6개) 6 × 36 + 위아래 32 = 248
// 학교급 펼침 +68 = 칩 28 × 2 + 사이 4 + 아래 8 → 316, 학년 펼침 +96 = 위 4 + 칩 28 × 3 + 사이 4 × 2 → 412
const MENU_PANEL_HEIGHT_CLASS_NAMES = {
  base: "h-62",
  schoolLevels: "h-79",
  grades: "h-103",
} as const;

function getPanelHeightClassName(expandedFieldId: string | null, expandedSchoolLevelId: string | null): string {
  if (expandedFieldId && expandedSchoolLevelId) {
    return MENU_PANEL_HEIGHT_CLASS_NAMES.grades;
  }
  return expandedFieldId ? MENU_PANEL_HEIGHT_CLASS_NAMES.schoolLevels : MENU_PANEL_HEIGHT_CLASS_NAMES.base;
}

type AppMenuProps = {
  onUnavailableSelect: () => void;
  className?: string;
};

export function AppMenu({ onUnavailableSelect, className }: AppMenuProps) {
  const isHomePage = usePathname() === HOME_PATH;
  const menu = useAppMenu();

  return (
    <nav
      aria-label={APP_MENU.label}
      className={className}
      onPointerEnter={menu.handleMenuPointerEnter}
      onPointerLeave={menu.handleMenuPointerLeave}
      onBlur={menu.handleMenuBlur}
      onKeyDown={menu.handleMenuKeyDown}
    >
      {/* 헤더 아래 전체 폭 흰 배경. 헤더 안에 겹쳐 띄워 아래 화면을 밀지 않고 덮는다.
          하위 목록보다 앞에 두어 같은 쌓임 순서에서 목록이 배경 위에 그려지게 한다 */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-x-0 top-full hidden border-t border-line bg-white shadow-card transition duration-150 ease-out lg:block",
          getPanelHeightClassName(menu.expandedFieldId, menu.expandedSchoolLevelId),
          menu.isOpen ? MENU_PANEL_VISIBILITY_CLASS_NAMES.open : MENU_PANEL_VISIBILITY_CLASS_NAMES.closed,
        )}
      />
      {/* 데스크톱은 같은 폭 열(1fr) — 열 폭은 가장 넓은 열(상위 또는 하위 메뉴)에 맞춰져 상위 줄 간격이 고르다 */}
      <ul className="flex items-center justify-between md:gap-1 lg:grid lg:h-full lg:auto-cols-fr lg:grid-flow-col">
        {APP_MENU.items.map((item) => (
          <AppMenuItem
            key={item.id}
            item={item}
            isCurrent={isHomePage && item.id === APP_MENU.currentItemId}
            isMenuOpen={menu.isOpen}
            isActive={menu.activeItemId === item.id}
            registerTopItem={menu.registerTopItem(item.id)}
            fieldSteps={{
              expandedFieldId: menu.expandedFieldId,
              expandedSchoolLevelId: menu.expandedSchoolLevelId,
              registerStepButton: menu.registerStepButton,
              onFieldToggle: menu.handleFieldToggle,
              onSchoolLevelToggle: menu.handleSchoolLevelToggle,
            }}
            onPointerEnter={(event) => menu.handleItemPointerEnter(item.id, event)}
            onFocus={() => menu.handleItemFocus(item.id)}
            onUnavailableSelect={onUnavailableSelect}
          />
        ))}
      </ul>
    </nav>
  );
}
