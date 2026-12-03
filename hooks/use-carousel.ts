// 캐러셀 상태와 조작 — 현재 장, ←/→ 키, 스와이프, 장이 바뀔 때의 포커스 이동을 관리한다
// 장을 넘기면 포커스가 있던 요소(숨겨지는 장 안, 사라지는 화살표·칩)가 없어질 수 있어 포커스 이동까지 이 훅이 맡는다
import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";

// 세로 스크롤과 구분하기 위해 가로로 이만큼 이상 밀었을 때만 장을 넘긴다
const SWIPE_THRESHOLD_PX = 48;

type FocusTarget = "previous" | "next" | "slide" | "tab";

/** 장 수를 받아 현재 장과 조작 핸들러, 포커스 이동에 쓰는 요소 ref를 돌려준다 */
export function useCarousel(slideCount: number) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slidesRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const previousButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const shortcutButtonRef = useRef<HTMLButtonElement>(null);
  // 1024 미만 장 탭(CarouselTabs). ←/→로 넘기면 포커스를 새 장의 탭으로 옮긴다
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pendingFocusRef = useRef<FocusTarget | null>(null);
  const swipeStartXRef = useRef<number | null>(null);

  const lastIndex = slideCount - 1;

  // 새 장의 inert가 풀린 뒤에야 그 안으로 포커스를 옮길 수 있으므로 렌더 후에 처리한다
  useEffect(() => {
    const target = pendingFocusRef.current;
    pendingFocusRef.current = null;
    if (target === "previous") previousButtonRef.current?.focus();
    if (target === "next") nextButtonRef.current?.focus();
    if (target === "slide") slideRefs.current[activeIndex]?.focus();
    if (target === "tab") tabRefs.current[activeIndex]?.focus();
  }, [activeIndex]);

  /** 포커스가 있던 요소가 장이 바뀌며 사라지면 이어서 둘 곳을 고른다. 그대로 남는 요소면 옮기지 않는다 */
  function getFocusTargetAfterChange(nextIndex: number): FocusTarget | null {
    const focusedElement = document.activeElement;
    if (tabRefs.current.some((tab) => tab !== null && tab === focusedElement)) {
      return "tab";
    }
    if (slidesRef.current?.contains(focusedElement) || focusedElement === shortcutButtonRef.current) {
      return "slide";
    }
    if (focusedElement === nextButtonRef.current && nextIndex === lastIndex) return "previous";
    if (focusedElement === previousButtonRef.current && nextIndex === 0) return "next";
    return null;
  }

  function goToSlide(nextIndex: number) {
    if (nextIndex < 0 || nextIndex > lastIndex || nextIndex === activeIndex) return;
    pendingFocusRef.current = getFocusTargetAfterChange(nextIndex);
    setActiveIndex(nextIndex);
  }

  function handleCarouselKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.key === "ArrowRight") {
      goToSlide(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      goToSlide(activeIndex - 1);
    } else {
      return;
    }
    event.preventDefault();
  }

  // 마우스 끌기는 글자 선택과 겹치므로 터치·펜만 스와이프로 본다
  function handleSlidesPointerDown(event: PointerEvent<HTMLElement>) {
    swipeStartXRef.current = event.pointerType === "mouse" ? null : event.clientX;
  }

  function handleSlidesPointerUp(event: PointerEvent<HTMLElement>) {
    if (swipeStartXRef.current === null) return;
    const distance = event.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (distance <= -SWIPE_THRESHOLD_PX) goToSlide(activeIndex + 1);
    if (distance >= SWIPE_THRESHOLD_PX) goToSlide(activeIndex - 1);
  }

  function handleSlidesPointerCancel() {
    swipeStartXRef.current = null;
  }

  return {
    activeIndex,
    hasPrevious: activeIndex > 0,
    hasNext: activeIndex < lastIndex,
    goToSlide,
    slidesRef,
    slideRefs,
    previousButtonRef,
    nextButtonRef,
    shortcutButtonRef,
    tabRefs,
    handleCarouselKeyDown,
    handleSlidesPointerDown,
    handleSlidesPointerUp,
    handleSlidesPointerCancel,
  };
}
