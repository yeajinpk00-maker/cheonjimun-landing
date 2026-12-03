// 캐러셀 점 표시 — 장마다 점 버튼(현재 장은 넓은 막대) + 다른 장에 있을 때 보이는 바로가기 칩 (STYLE_GUIDE 6장)
// 1024 이상은 장 아래에서 aria-current 점으로, 1024 미만은 장 위에서 tablist/tab 점으로 같은 모양을 쓴다
import type { Ref, RefObject } from "react";

import { cn } from "@/lib/utils/cn";

// 점을 탭으로 쓸 때 필요한 값 — 지금 장 점만 Tab 순서에 두고(roving tabindex), ←/→는 캐러셀이 받아 포커스를 새 점으로 옮긴다
type CarouselTabList = {
  label: string;
  // 점마다 보여주는 장 요소 id (aria-controls)
  panelIds: readonly string[];
  tabRefs: RefObject<(HTMLButtonElement | null)[]>;
};

type CarouselControlsProps = {
  slideNames: readonly string[];
  activeIndex: number;
  onSlideSelect: (index: number) => void;
  shortcutLabel?: string;
  onShortcutClick?: () => void;
  // 칩을 누르면 칩이 사라지므로, 캐러셀이 포커스를 옮길 곳을 정하려고 칩 요소를 확인한다
  shortcutButtonRef?: Ref<HTMLButtonElement>;
  tabList?: CarouselTabList;
  // 보일 화면 폭(예: 1024 이상만)
  className?: string;
};

export function CarouselControls({
  slideNames,
  activeIndex,
  onSlideSelect,
  shortcutLabel,
  onShortcutClick,
  shortcutButtonRef,
  tabList,
  className,
}: CarouselControlsProps) {
  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-3", className)}>
      <div role={tabList ? "tablist" : undefined} aria-label={tabList?.label} className="flex items-center">
        {slideNames.map((name, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={name}
              ref={
                tabList
                  ? (element) => {
                      tabList.tabRefs.current[index] = element;
                    }
                  : undefined
              }
              type="button"
              aria-label={name}
              {...(tabList
                ? {
                    role: "tab",
                    "aria-selected": isActive,
                    "aria-controls": tabList.panelIds[index],
                    tabIndex: isActive ? 0 : -1,
                  }
                : { "aria-current": isActive ? "true" : undefined })}
              onClick={() => onSlideSelect(index)}
              className="flex h-8 cursor-pointer items-center px-1"
            >
              {/* 현재 장은 넓은 막대로 모양까지 바꿔 색만으로 구분하지 않는다 */}
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 rounded-full transition duration-150 ease-out",
                  isActive ? "w-7 bg-primary" : "w-2 bg-primary/40",
                )}
              />
            </button>
          );
        })}
      </div>
      {shortcutLabel && (
        <button
          ref={shortcutButtonRef}
          type="button"
          onClick={onShortcutClick}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-4 py-2 text-label text-primary transition duration-150 ease-out hover:inset-ring-2 hover:inset-ring-primary"
        >
          {shortcutLabel}
          <span aria-hidden="true">→</span>
        </button>
      )}
    </div>
  );
}
