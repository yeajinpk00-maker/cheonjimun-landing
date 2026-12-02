// 길게 눌러 끌어서 닫기 — 모바일(1024 미만) 플로팅 챗봇에 쓴다 (STYLE_GUIDE 6장 플로팅 버튼)
// 길게 누르기 전에 손가락이 움직이면 스크롤로 보고 끌기를 시작하지 않는다. 끄는 동안만 닫기 영역이 보이고,
// 거기 놓으면 onDismiss, 다른 곳에 놓으면 원래 자리로 돌아간다. 위치는 CSS 변수(--drag-x/y)로만 바꾼다
import { useEffect, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";

// 이만큼 누르고 있어야 끌기가 시작된다
export const LONG_PRESS_DELAY_MS = 400;

// 길게 누르기 전에 이보다 많이 움직이면 스크롤하려는 것으로 본다
const SCROLL_INTENT_DISTANCE_PX = 8;

// 데스크톱 플로팅 버튼은 끌지 않는다
const MOBILE_MEDIA_QUERY = "(max-width: 1023px)";

type Press = {
  pointerId: number;
  startX: number;
  startY: number;
  timerId: number;
};

// matchMedia가 없는 환경(테스트 jsdom 등)은 데스크톱으로 보고 끌지 않는다
function isMobileViewport(): boolean {
  return window.matchMedia?.(MOBILE_MEDIA_QUERY).matches ?? false;
}

function isPointInside(element: HTMLElement | null, x: number, y: number): boolean {
  if (!element) {
    return false;
  }
  const rect = element.getBoundingClientRect();
  return x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom;
}

/** 움직일 묶음·닫기 영역 ref, 끄는 중인지·닫기 영역 위인지, 누를 버튼에 붙일 포인터 핸들러를 돌려준다 */
export function useDragToDismiss(onDismiss: () => void) {
  const [isDragging, setIsDragging] = useState(false);
  const [isOverDropZone, setIsOverDropZone] = useState(false);
  // 움직일 묶음(버튼 + 작은 닫기 버튼). 포인터 핸들러는 그 안의 버튼에 붙인다
  const targetRef = useRef<HTMLDivElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const pressRef = useRef<Press | null>(null);
  const isDraggingRef = useRef(false);
  // 끌기가 끝난 직후 이어지는 click은 버튼을 누른 것이 아니라서 무시한다
  const wasDraggedRef = useRef(false);

  useEffect(() => () => window.clearTimeout(pressRef.current?.timerId), []);

  // 끄는 동안 페이지가 스크롤되지 않게 한다. React의 터치 핸들러는 passive라 preventDefault가 안 돼 직접 붙인다
  useEffect(() => {
    const target = targetRef.current;
    if (!target) {
      return;
    }
    function handleTouchMove(event: TouchEvent) {
      if (isDraggingRef.current) {
        event.preventDefault();
      }
    }
    target.addEventListener("touchmove", handleTouchMove, { passive: false });
    return () => target.removeEventListener("touchmove", handleTouchMove);
  }, []);

  function moveTarget(x: number, y: number) {
    targetRef.current?.style.setProperty("--drag-x", `${x}px`);
    targetRef.current?.style.setProperty("--drag-y", `${y}px`);
  }

  function endPress() {
    window.clearTimeout(pressRef.current?.timerId);
    pressRef.current = null;
  }

  function endDrag() {
    isDraggingRef.current = false;
    setIsDragging(false);
    setIsOverDropZone(false);
    moveTarget(0, 0);
  }

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    if (!isMobileViewport() || event.button !== 0) {
      return;
    }
    const { pointerId, clientX, clientY } = event;
    const target = event.currentTarget;
    endPress();
    pressRef.current = {
      pointerId,
      startX: clientX,
      startY: clientY,
      timerId: window.setTimeout(() => {
        isDraggingRef.current = true;
        setIsDragging(true);
        // 손가락이 버튼 밖으로 나가도 이벤트를 계속 받는다(jsdom 등 지원하지 않는 곳은 건너뜀)
        if ("setPointerCapture" in target) {
          target.setPointerCapture(pointerId);
        }
      }, LONG_PRESS_DELAY_MS),
    };
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const press = pressRef.current;
    if (!press || press.pointerId !== event.pointerId) {
      return;
    }
    const deltaX = event.clientX - press.startX;
    const deltaY = event.clientY - press.startY;
    if (!isDraggingRef.current) {
      if (Math.hypot(deltaX, deltaY) > SCROLL_INTENT_DISTANCE_PX) {
        endPress();
      }
      return;
    }
    moveTarget(deltaX, deltaY);
    setIsOverDropZone(isPointInside(dropZoneRef.current, event.clientX, event.clientY));
  }

  function handlePointerUp(event: PointerEvent<HTMLElement>) {
    const press = pressRef.current;
    if (!press || press.pointerId !== event.pointerId) {
      return;
    }
    endPress();
    if (!isDraggingRef.current) {
      return;
    }
    wasDraggedRef.current = true;
    const isDropped = isPointInside(dropZoneRef.current, event.clientX, event.clientY);
    endDrag();
    if (isDropped) {
      onDismiss();
    }
  }

  function handlePointerCancel() {
    endPress();
    if (isDraggingRef.current) {
      endDrag();
    }
  }

  /** 끌기 직후의 click이면 true — 버튼의 click 핸들러가 먼저 확인한다 */
  function consumeDragClick(): boolean {
    const wasDragged = wasDraggedRef.current;
    wasDraggedRef.current = false;
    return wasDragged;
  }

  // 모바일에서 길게 누르면 뜨는 브라우저 메뉴(이미지 저장 등)를 막는다
  function handleContextMenu(event: MouseEvent) {
    if (isMobileViewport()) {
      event.preventDefault();
    }
  }

  return {
    isDragging,
    isOverDropZone,
    targetRef,
    dropZoneRef,
    consumeDragClick,
    targetHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerCancel,
      onContextMenu: handleContextMenu,
    },
  };
}
