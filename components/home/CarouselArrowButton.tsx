// 캐러셀 양옆 이전·다음 버튼 — 데스크톱(≥1024)에서만 보인다. 좁은 폭에서는 내용과 겹치므로 점·칩·스와이프로 넘긴다
import type { Ref } from "react";

import { ChevronLeftIcon, ChevronRightIcon } from "@/components/home/home-icons";
import { cn } from "@/lib/utils/cn";

// 장 칸 양옆 여백(64)에서 바깥으로 12 더 내어, 버튼(48)과 장 내용 사이를 32 띄운다(64 − 48 + 12 + 장 안쪽 여백 4)
const ARROW_DIRECTIONS = {
  previous: { Icon: ChevronLeftIcon, positionClassName: "-left-3" },
  next: { Icon: ChevronRightIcon, positionClassName: "-right-3" },
} as const;

type CarouselArrowButtonProps = {
  direction: keyof typeof ARROW_DIRECTIONS;
  label: string;
  onClick: () => void;
  ref?: Ref<HTMLButtonElement>;
};

export function CarouselArrowButton({ direction, label, onClick, ref }: CarouselArrowButtonProps) {
  const { Icon, positionClassName } = ARROW_DIRECTIONS[direction];

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "absolute top-1/2 hidden size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white text-primary shadow-card transition duration-150 ease-out hover:bg-primary-soft lg:flex",
        positionClassName,
      )}
    >
      <Icon className="size-6" />
    </button>
  );
}
