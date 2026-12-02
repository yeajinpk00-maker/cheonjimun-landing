"use client";

// 첫 화면 캐러셀 — 자동 넘김 없이 이전·다음 버튼, 점 버튼, 스와이프, ←/→ 키, 바로가기 칩으로 넘긴다 (STYLE_GUIDE 6장)
// 장을 가로로 늘어놓은 트랙을 옮겨 옆으로 밀려 넘어가게 하고(350ms), 트랙 높이는 큰 장에 맞춰져 넘길 때 화면이 흔들리지 않는다.
// 안 보이는 장은 inert로 Tab·스크린리더에서 빼고, 바뀐 장은 숨김 aria-live 문구로 알린다. reduced-motion이면 전역 규칙이 즉시 전환한다
import type { ReactNode } from "react";

import { CarouselArrowButton } from "@/components/home/CarouselArrowButton";
import { CarouselControls } from "@/components/home/CarouselControls";
import { useCarousel } from "@/hooks/use-carousel";
import { cn } from "@/lib/utils/cn";

export type CarouselSlide = {
  id: string;
  name: string;
  content: ReactNode;
};

type CarouselShortcut = {
  label: string;
  slideId: string;
};

type HomeCarouselProps = {
  label: string;
  slides: readonly CarouselSlide[];
  previousLabel: string;
  nextLabel: string;
  // 다른 장에 있을 때만 보이는 바로가기 칩 (예: 1장에서 챌린지 장으로)
  shortcut?: CarouselShortcut;
};

// 인라인 style 없이 트랙 위치를 정하려고 장 순서마다 이동 클래스를 둔다(첫 화면은 2장)
const TRACK_OFFSET_CLASS_NAMES = ["translate-x-0", "-translate-x-full"];

export function HomeCarousel({ label, slides, previousLabel, nextLabel, shortcut }: HomeCarouselProps) {
  const {
    activeIndex,
    hasPrevious,
    hasNext,
    goToSlide,
    slidesRef,
    slideRefs,
    previousButtonRef,
    nextButtonRef,
    shortcutButtonRef,
    handleCarouselKeyDown,
    handleSlidesPointerDown,
    handleSlidesPointerUp,
    handleSlidesPointerCancel,
  } = useCarousel(slides.length);
  const shortcutIndex = shortcut ? slides.findIndex((slide) => slide.id === shortcut.slideId) : -1;
  const isShortcutVisible = shortcut !== undefined && activeIndex !== shortcutIndex;

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={handleCarouselKeyDown}
      className="flex flex-col gap-4 lg:gap-6 screen-short:gap-4 screen-shorter:gap-2"
    >
      <div className="relative">
        {/* 옆 장은 가로로만 잘라 숨긴다(overflow-x: clip이라 띠 그림자·배지는 위아래로 잘리지 않는다).
            1024 미만은 자르는 칸을 페이지 좌우 여백(20, 768 이상 24)까지 넓히고 장 안쪽에 같은 여백을 둔다 —
            내용 폭은 그대로이고, 가운데 둔 휴대폰 밖 라벨이 화면 끝까지 보인다.
            1024 이상은 장마다 좌우 4px 여백으로 가장자리 요소의 포커스 링이 잘리지 않게 하고,
            좌우 여백(64)은 양옆 화살표 자리라 내용과 겹치지 않는다 */}
        <div className="-mx-5 overflow-x-clip md:-mx-6 lg:mx-16">
          {/* touch-pan-y: 세로 스크롤은 브라우저에 맡기고 가로 밀기만 포인터 이벤트로 받는다.
              1024 미만은 지금 장의 높이만 차지한다(옆 장은 높이 0, 내용은 옆으로 밀려 잘려 보이지 않음) —
              짧은 2장 아래에 1장 높이만큼 빈 칸이 생기지 않게 */}
          <div
            ref={slidesRef}
            onPointerDown={handleSlidesPointerDown}
            onPointerUp={handleSlidesPointerUp}
            onPointerCancel={handleSlidesPointerCancel}
            className={cn(
              "flex touch-pan-y transition-transform duration-350 ease-out max-lg:items-start",
              TRACK_OFFSET_CLASS_NAMES[activeIndex],
            )}
          >
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={slide.id}
                  ref={(element) => {
                    slideRefs.current[index] = element;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} / ${slides.length}`}
                  aria-hidden={isActive ? undefined : true}
                  inert={!isActive}
                  tabIndex={-1}
                  className={cn(
                    "w-full shrink-0 rounded-xl px-5 focus-visible:-outline-offset-2 md:px-6 lg:px-1",
                    !isActive && "max-lg:h-0",
                  )}
                >
                  {slide.content}
                </div>
              );
            })}
          </div>
        </div>
        {/* 화살표는 넘길 장이 있는 쪽만 보인다 */}
        {hasPrevious && (
          <CarouselArrowButton
            ref={previousButtonRef}
            direction="previous"
            label={previousLabel}
            onClick={() => goToSlide(activeIndex - 1)}
          />
        )}
        {hasNext && (
          <CarouselArrowButton
            ref={nextButtonRef}
            direction="next"
            label={nextLabel}
            onClick={() => goToSlide(activeIndex + 1)}
          />
        )}
      </div>

      <CarouselControls
        slideNames={slides.map((slide) => slide.name)}
        activeIndex={activeIndex}
        onSlideSelect={goToSlide}
        shortcutLabel={isShortcutVisible ? shortcut.label : undefined}
        onShortcutClick={() => goToSlide(shortcutIndex)}
        shortcutButtonRef={shortcutButtonRef}
      />

      <p aria-live="polite" className="sr-only">
        {`${activeIndex + 1} / ${slides.length} ${slides[activeIndex].name}`}
      </p>
    </div>
  );
}
