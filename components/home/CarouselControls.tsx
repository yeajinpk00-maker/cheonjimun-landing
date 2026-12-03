// 캐러셀 아래 조작 줄 — 장마다 점 버튼(현재 장 aria-current) + 다른 장에 있을 때 보이는 바로가기 칩 (STYLE_GUIDE 6장)
import type { Ref } from "react";

import { cn } from "@/lib/utils/cn";

type CarouselControlsProps = {
  slideNames: readonly string[];
  activeIndex: number;
  onSlideSelect: (index: number) => void;
  shortcutLabel?: string;
  onShortcutClick?: () => void;
  // 칩을 누르면 칩이 사라지므로, 캐러셀이 포커스를 옮길 곳을 정하려고 칩 요소를 확인한다
  shortcutButtonRef?: Ref<HTMLButtonElement>;
};

export function CarouselControls({
  slideNames,
  activeIndex,
  onSlideSelect,
  shortcutLabel,
  onShortcutClick,
  shortcutButtonRef,
}: CarouselControlsProps) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 max-lg:hidden">
      <div className="flex items-center">
        {slideNames.map((name, index) => {
          const isActive = index === activeIndex;
          return (
            <button
              key={name}
              type="button"
              aria-label={name}
              aria-current={isActive ? "true" : undefined}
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
