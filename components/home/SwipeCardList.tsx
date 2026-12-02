"use client";

// 옆으로 넘기는 카드 목록 — 화면 2 기능 카드, 화면 3 시선추적 단계에 쓴다.
// 768 미만은 가로로 넘기는 카드(scroll-snap, 카드 폭 11/12라 다음 카드가 살짝 보임) + 점 + 넘김 안내,
// 768 이상은 layoutClassName의 배치(점·안내 없음). 목록 의미(ul/ol + li)는 그대로 두고,
// 넘길 수 있을 때만 목록에 Tab으로 닿게 해 키보드로도 넘긴다 (STYLE_GUIDE 6장)
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { SWIPE_HINT } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 카드 영역이 이만큼 보이면 "처음 화면에 들어왔다"로 보고 안내 화살표를 한 번 움직인다
const ENTER_VISIBLE_RATIO = 0.5;

// 768 미만 넘김 목록 — 페이지 좌우 여백(20)까지 넓혀 카드가 화면 끝에서 잘려 보이게 하고, 넘김 기준점은 여백 안쪽에 둔다.
// 768 이상은 목록이 스크롤 영역이 아니라 카드의 snap 기준점이 페이지 세로 스크롤(화면 단위 멈춤)에 붙으므로 snap을 모두 끈다
const LIST_CLASS_NAME =
  "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto scroll-smooth px-5 scrollbar-none motion-reduce:scroll-auto md:mx-0 md:snap-none md:overflow-visible md:px-0";
const ITEM_CLASS_NAME = "w-11/12 shrink-0 snap-start md:w-auto md:snap-align-none";

type SwipeCardListProps = {
  // dotLabel: 그 카드로 가는 점 버튼 이름. 서버 컴포넌트가 넘기므로 함수 대신 문자열로 받는다
  cards: readonly { id: string; dotLabel: string; content: ReactNode }[];
  // 넘길 수 있을 때 목록 이름(화면 낭독기)
  listLabel: string;
  // 순서가 있는 목록(단계)은 ol
  isOrdered?: boolean;
  // 768 이상 배치와 카드 칸 추가 클래스
  layoutClassName?: string;
  itemClassName?: string;
};

export function SwipeCardList({
  cards,
  listLabel,
  isOrdered = false,
  layoutClassName,
  itemClassName,
}: SwipeCardListProps) {
  const List = isOrdered ? "ol" : "ul";
  const listRef = useRef<HTMLOListElement & HTMLUListElement>(null);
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
  function getCardScrollLeft(list: HTMLElement, index: number): number {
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
      <List
        ref={listRef}
        aria-label={isScrollable ? listLabel : undefined}
        tabIndex={isScrollable ? 0 : undefined}
        onScroll={handleListScroll}
        className={cn(LIST_CLASS_NAME, layoutClassName)}
      >
        {cards.map((card) => (
          <li key={card.id} className={cn(ITEM_CLASS_NAME, itemClassName)}>
            {card.content}
          </li>
        ))}
      </List>
      <div className="flex flex-col items-center gap-1 md:hidden">
        <div className="flex items-center gap-1">
          {cards.map((card, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={card.id}
                type="button"
                aria-label={card.dotLabel}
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
          {SWIPE_HINT}
          <span aria-hidden="true" className={cn("inline-block", hasEntered && "motion-safe:animate-swipe-hint")}>
            →
          </span>
        </p>
      </div>
    </div>
  );
}
