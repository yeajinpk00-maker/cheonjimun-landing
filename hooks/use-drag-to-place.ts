// 끌어서 옮기거나 닫기 — 모바일(1024 미만) 플로팅 챗봇에 쓴다 (STYLE_GUIDE 6장 플로팅 버튼)
// 누른 채 8px 넘게 움직이면 바로 끌기가 시작되고(그보다 적으면 누르기 = click), 놓은 자리에 머문다(화면 끝 안쪽으로 제한).
// 끄는 동안만 닫기 영역이 보이고, 거기 놓으면 onDismiss. 위치는 이 화면을 보는 동안만 기억하고 저장하지 않는다.
// 위치는 CSS 변수(--drag-x/y)로만 바꾼다. 누를 요소는 touch-action: none이라 손가락 움직임이 스크롤 대신 포인터 이벤트로 온다
import { useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";

// 이보다 많이 움직여야 끌기로 본다(그 전에 떼면 누르기)
export const DRAG_START_DISTANCE_PX = 8;

// 끌어 놓은 대상(챗봇)이 화면 끝에서 떨어지는 최소 거리
const VIEWPORT_EDGE_GAP_PX = 8;

// 데스크톱 플로팅 버튼은 끌지 않는다
const MOBILE_MEDIA_QUERY = "(max-width: 1023px)";

type Offset = { x: number; y: number };

type Press = {
  pointerId: number;
  startX: number;
  startY: number;
  // 누를 때의 머문 위치와, 옮기기 전(0, 0) 자리의 대상 영역 — 화면 안으로 제한할 때 쓴다
  startOffset: Offset;
  homeRect: DOMRect;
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

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

// 화면 위에 고정된 헤더(z-20)가 대상을 덮어 다시 누를 수 없게 되지 않도록, 위쪽 한계는 헤더 아래로 둔다
function getTopLimit(): number {
  const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
  return Math.max(headerBottom, 0) + VIEWPORT_EDGE_GAP_PX;
}

/** 옮기기 전 자리(homeRect)에서 offset만큼 옮겨도 대상이 헤더 아래·화면 끝 안쪽에 있게 offset을 줄인다 */
function clampOffsetToViewport(offset: Offset, homeRect: DOMRect): Offset {
  return {
    x: clamp(offset.x, VIEWPORT_EDGE_GAP_PX - homeRect.left, window.innerWidth - VIEWPORT_EDGE_GAP_PX - homeRect.right),
    y: clamp(offset.y, getTopLimit() - homeRect.top, window.innerHeight - VIEWPORT_EDGE_GAP_PX - homeRect.bottom),
  };
}

/** 움직일 대상·닫기 영역 ref, 끄는 중인지·닫기 영역 위인지, 누를 버튼에 붙일 포인터 핸들러, 제자리로 돌리기를 돌려준다 */
export function useDragToPlace(onDismiss: () => void) {
  const [isDragging, setIsDragging] = useState(false);
  const [isOverDropZone, setIsOverDropZone] = useState(false);
  // 움직일 대상(챗봇 라벨 + 버튼). 포인터 핸들러는 그 안의 버튼에 붙인다
  const targetRef = useRef<HTMLDivElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const pressRef = useRef<Press | null>(null);
  const offsetRef = useRef<Offset>({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  // 끌기가 끝난 직후 이어지는 click은 버튼을 누른 것이 아니라서 무시한다
  const wasDraggedRef = useRef(false);

  function moveTarget(offset: Offset) {
    offsetRef.current = offset;
    targetRef.current?.style.setProperty("--drag-x", `${offset.x}px`);
    targetRef.current?.style.setProperty("--drag-y", `${offset.y}px`);
  }

  function endDrag() {
    pressRef.current = null;
    isDraggingRef.current = false;
    setIsDragging(false);
    setIsOverDropZone(false);
  }

  /** 옮긴 자리를 잊고 원래 자리(오른쪽 아래)로 돌린다 */
  function resetPosition() {
    moveTarget({ x: 0, y: 0 });
  }

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    const target = targetRef.current;
    if (!isMobileViewport() || event.button !== 0 || !target) {
      return;
    }
    const { x, y } = offsetRef.current;
    const rect = target.getBoundingClientRect();
    pressRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      startOffset: { x, y },
      homeRect: DOMRect.fromRect({ x: rect.left - x, y: rect.top - y, width: rect.width, height: rect.height }),
    };
    // 손가락이 버튼 밖으로 나가도 이벤트를 계속 받는다(jsdom 등 지원하지 않는 곳은 건너뜀)
    const button = event.currentTarget;
    if ("setPointerCapture" in button) {
      button.setPointerCapture(event.pointerId);
    }
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const press = pressRef.current;
    if (!press || press.pointerId !== event.pointerId) {
      return;
    }
    const deltaX = event.clientX - press.startX;
    const deltaY = event.clientY - press.startY;
    if (!isDraggingRef.current) {
      if (Math.hypot(deltaX, deltaY) <= DRAG_START_DISTANCE_PX) {
        return;
      }
      isDraggingRef.current = true;
      setIsDragging(true);
    }
    moveTarget(
      clampOffsetToViewport({ x: press.startOffset.x + deltaX, y: press.startOffset.y + deltaY }, press.homeRect),
    );
    setIsOverDropZone(isPointInside(dropZoneRef.current, event.clientX, event.clientY));
  }

  function handlePointerUp(event: PointerEvent<HTMLElement>) {
    const press = pressRef.current;
    if (!press || press.pointerId !== event.pointerId) {
      return;
    }
    if (!isDraggingRef.current) {
      pressRef.current = null;
      return;
    }
    wasDraggedRef.current = true;
    const isDropped = isPointInside(dropZoneRef.current, event.clientX, event.clientY);
    endDrag();
    if (isDropped) {
      resetPosition();
      onDismiss();
    }
  }

  // 브라우저가 끌기를 빼앗으면(전화 수신 등) 끌기 전 자리로 돌린다
  function handlePointerCancel() {
    const press = pressRef.current;
    if (press && isDraggingRef.current) {
      moveTarget(press.startOffset);
    }
    endDrag();
  }

  /** 끌기 직후의 click이면 true — 버튼의 click 핸들러가 먼저 확인한다 */
  function consumeDragClick(): boolean {
    const wasDragged = wasDraggedRef.current;
    wasDraggedRef.current = false;
    return wasDragged;
  }

  // 모바일에서 누른 채 있으면 뜨는 브라우저 메뉴(이미지 저장 등)를 막는다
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
    resetPosition,
    targetHandlers: {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: handlePointerCancel,
      onContextMenu: handleContextMenu,
    },
  };
}
