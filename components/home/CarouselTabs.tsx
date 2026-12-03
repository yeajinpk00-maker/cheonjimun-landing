// 첫 화면 캐러셀 위 탭 — 1024 미만에서 장 이름 버튼 2개로 지금 장과 넘길 장을 보여준다 (STYLE_GUIDE 6장)
// 지금 장 탭만 Tab 순서에 두고(roving tabindex), ←/→는 캐러셀이 받아 장을 넘기며 포커스를 새 탭으로 옮긴다
import type { ReactNode, RefObject } from "react";

import { cn } from "@/lib/utils/cn";

type CarouselTab = {
  id: string;
  label: string;
  icon?: ReactNode;
  // 이 탭이 보여주는 장 요소 id (aria-controls)
  panelId: string;
};

type CarouselTabsProps = {
  label: string;
  tabs: readonly CarouselTab[];
  activeIndex: number;
  onTabSelect: (index: number) => void;
  tabRefs: RefObject<(HTMLButtonElement | null)[]>;
};

export function CarouselTabs({ label, tabs, activeIndex, onTabSelect, tabRefs }: CarouselTabsProps) {
  return (
    <div role="tablist" aria-label={label} className="flex justify-center gap-2 lg:hidden">
      {tabs.map((tab, index) => {
        const isActive = index === activeIndex;
        return (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={tab.panelId}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onTabSelect(index)}
            className={cn(
              "inline-flex h-11 cursor-pointer items-center gap-1 rounded-full px-4 text-label transition duration-150 ease-out",
              isActive ? "bg-primary text-white" : "bg-white text-primary",
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
