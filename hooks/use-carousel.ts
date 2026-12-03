// 캐러셀 상태와 조작 — 현재 장, ←/→ 키, 스와이프, 장이 바뀔 때의 포커스 이동, 처음 한 번의 넘김 안내를 관리한다
// 장을 넘기면 포커스가 있던 요소(숨겨지는 장 안, 사라지는 화살표·칩)가 없어질 수 있어 포커스 이동까지 이 훅이 맡는다
import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";

// 세로 스크롤과 구분하기 위해 가로로 이만큼 이상 밀었을 때만 장을 넘긴다
const SWIPE_THRESHOLD_PX = 48;

// 장 트랙이 이만큼 보이면 "화면에 들어왔다"고 보고 넘김 힌트를 한 번 보여 준다
const HINT_VISIBLE_RATIO = 0.5;

// 넘김 안내를 보여 주는 시간 — 1024 미만 스와이프 안내 애니메이션(globals.css carousel-swipe-guide, 2.6s)과 같다.
// 1024 이상 24px 힌트(0.6s 뒤 0.8s)는 그 전에 끝나므로 이때 클래스가 빠져도 화면은 그대로다
const HINT_DURATION_MS = 2600;

type FocusTarget = "previous" | "next" | "slide" | "tab";

/** 장 수를 받아 현재 장과 조작 핸들러, 포커스 이동에 쓰는 요소 ref를 돌려준다 */
export function useCarousel(slideCount: number) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slidesRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const previousButtonRef = useRef<HTMLButtonElement>(null);
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const shortcutButtonRef = useRef<HTMLButtonElement>(null);
  // 1024 미만 장 위 점(tab). ←/→로 넘기면 포커스를 새 장의 점으로 옮긴다
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pendingFocusRef = useRef<FocusTarget | null>(null);
  const swipeStartXRef = useRef<number | null>(null);
  // 넘김 안내 — 트랙이 처음 화면에 들어오면 켜고, 정해진 시간이 지나거나 그 전이든 도중이든 사용자가 먼저 조작하면 끈다(다시 켜지 않아 한 번뿐)
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [hasHintEnded, setHasHintEnded] = useState(false);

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

  // use-is-in-view는 보일 때마다 값이 바뀌는 훅이라, 한 번 들어오면 관찰을 끝내는 이 용도에는 따로 관찰한다(SwipeCardList와 같은 방식).
  // IntersectionObserver가 없는 환경(테스트 jsdom)은 힌트 없이 둔다
  useEffect(() => {
    const slides = slidesRef.current;
    if (!slides || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasEnteredView(true);
          observer.disconnect();
        }
      },
      { threshold: HINT_VISIBLE_RATIO },
    );
    observer.observe(slides);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEnteredView) {
      return;
    }
    const timer = setTimeout(() => setHasHintEnded(true), HINT_DURATION_MS);
    return () => clearTimeout(timer);
  }, [hasEnteredView]);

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
    setHasInteracted(true);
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
    // 장을 만지기 시작하면(넘기려는 중일 수 있음) 안내를 멈춘다
    setHasInteracted(true);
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
    isHintActive: hasEnteredView && !hasInteracted && !hasHintEnded,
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
