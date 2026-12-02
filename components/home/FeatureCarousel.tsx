"use client";

// 화면 2 기능 카드 목록 — 768 미만은 가로로 넘기는 카드(scroll-snap, 카드 폭 11/12라 다음 카드가 살짝 보임) + 점 + 넘김 안내,
// 768 이상은 3열 그리드(점·안내 없음). 목록 의미(ul/li)는 그대로 두고, 넘길 수 있을 때만 목록에 Tab으로 닿게 해 키보드로도 넘긴다 (STYLE_GUIDE 6장)
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { FEATURES } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 카드 영역이 이만큼 보이면 "처음 화면에 들어왔다"로 보고 안내 화살표를 한 번 움직인다
const ENTER_VISIBLE_RATIO = 0.5;

type FeatureCarouselProps = {
  cards: readonly { id: string; content: ReactNode }[];
};

export function FeatureCarousel({ cards }: FeatureCarouselProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrollable, setIsScrollable] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  // 화면 폭이 바뀌면(회전 등) 넘길 수 있는지 다시 잰다 — 768 이상 그리드는 넘기지 않는다
  useEffect(() => {
    const list = listRef.current;
    if (!list) {
      return;
    }
    function updateScrollable() {
      if (list) {
        setIsScrollable(list.scrollWidth > list.clientWidth);
      }
    }
    updateScrollable();
    window.addEventListener("resize", updateScrollable);
    return () => window.removeEventListener("resize", updateScrollable);
  }, []);

  useEffect(() => {
    const list = listRef.current;
    if (!list) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: ENTER_VISIBLE_RATIO },
    );
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  /** 카드 i의 왼쪽 끝 스크롤 위치(첫 카드 기준) */
  function getCardScrollLeft(list: HTMLUListElement, index: number): number {
    const items = list.children as HTMLCollectionOf<HTMLElement>;
    return items[index].offsetLeft - items[0].offsetLeft;
  }

  function handleListScroll() {
    const list = listRef.current;
    if (!list) {
      return;
    }
    // 지금 스크롤 위치에 가장 가까운 카드가 현재 카드
    const distances = cards.map((_, index) => Math.abs(getCardScrollLeft(list, index) - list.scrollLeft));
    setActiveIndex(distances.indexOf(Math.min(...distances)));
  }

  function handleDotClick(index: number) {
    const list = listRef.current;
    list?.scrollTo({ left: getCardScrollLeft(list, index) });
  }

  return (
    <div className="flex flex-col gap-3 md:contents">
      {/* 768 미만은 페이지 좌우 여백(20)까지 넓혀 카드가 화면 끝에서 잘려 보이게 하고, 넘김 기준점은 여백 안쪽에 둔다 */}
      <ul
        ref={listRef}
        aria-label={isScrollable ? FEATURES.listLabel : undefined}
        tabIndex={isScrollable ? 0 : undefined}
        onScroll={handleListScroll}
        className="-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto scroll-smooth px-5 scrollbar-none motion-reduce:scroll-auto md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 lg:gap-6"
      >
        {cards.map((card) => (
          <li key={card.id} className="w-11/12 shrink-0 snap-start md:w-auto">
            {card.content}
          </li>
        ))}
      </ul>
      <div className="flex flex-col items-center gap-1 md:hidden">
        <div className="flex items-center gap-1">
          {cards.map((card, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={card.id}
                type="button"
                aria-label={FEATURES.getCardDotLabel(index + 1)}
                aria-current={isActive ? "true" : undefined}
                onClick={() => handleDotClick(index)}
                className="flex h-8 cursor-pointer items-center px-1"
              >
                {/* 현재 카드는 넓은 막대로 모양까지 바꿔 색만으로 구분하지 않는다(첫 화면 캐러셀 점과 같음) */}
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
        <p className="flex items-center gap-1 text-caption text-ink-sub">
          {FEATURES.swipeHint}
          <span aria-hidden="true" className={cn("inline-block", hasEntered && "motion-safe:animate-swipe-hint")}>
            →
          </span>
        </p>
      </div>
    </div>
  );
}
