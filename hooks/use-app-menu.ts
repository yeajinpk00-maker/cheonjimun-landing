// 헤더 펼침 메뉴의 열림 상태 — 마우스·포커스로 열고, 마우스 이탈(지연)·포커스 이탈·Esc로 닫는다 (SPEC 5장, STYLE_GUIDE 6장)
// 탐색 분야의 학교급 → 학년 2단계는 useMenuFieldSteps가 맡고, 패널이 닫히면 함께 접히며 Esc는 안쪽 단계부터 닫는다
import { useEffect, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, PointerEvent } from "react";

import { useMenuFieldSteps } from "@/hooks/use-menu-field-steps";

// 메뉴와 패널 사이를 지나는 짧은 순간에 닫혔다 다시 열리는 깜빡임을 막는 지연
const CLOSE_DELAY_MS = 150;

// 펼침 패널은 데스크톱(lg)에서만 보이므로, 그보다 좁으면 열지 않아 aria-expanded가 화면과 어긋나지 않게 한다
const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";

function isDesktopViewport(): boolean {
  return window.matchMedia(DESKTOP_MEDIA_QUERY).matches;
}

/** 펼침 메뉴의 열림 상태·지금 가리킨 메뉴·탐색 2단계 상태와, 메뉴 영역(nav)·상위 메뉴에 붙일 핸들러를 돌려준다 */
export function useAppMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItemId, setActiveItemId] = useState<string | null>(null);
  const fieldSteps = useMenuFieldSteps();
  const closeTimerRef = useRef<number | undefined>(undefined);
  const topItemElementsRef = useRef(new Map<string, HTMLElement>());
  // Esc로 닫은 뒤 상위 메뉴로 포커스를 돌려줄 때, 그 포커스로 메뉴가 다시 열리지 않게 한다
  const isReturningFocusRef = useRef(false);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  function openMenu(itemId: string) {
    if (!isDesktopViewport()) {
      return;
    }
    window.clearTimeout(closeTimerRef.current);
    setIsOpen(true);
    setActiveItemId(itemId);
  }

  function closeMenu() {
    window.clearTimeout(closeTimerRef.current);
    setIsOpen(false);
    setActiveItemId(null);
    fieldSteps.resetSteps();
  }

  /** 상위 메뉴 요소를 id로 기억해 Esc 뒤 포커스를 돌려줄 곳으로 쓴다 */
  function registerTopItem(itemId: string) {
    return (element: HTMLElement | null) => {
      if (element) {
        topItemElementsRef.current.set(itemId, element);
      } else {
        topItemElementsRef.current.delete(itemId);
      }
    };
  }

  function handleItemPointerEnter(itemId: string, event: PointerEvent) {
    if (event.pointerType === "mouse") {
      openMenu(itemId);
    }
  }

  function handleItemFocus(itemId: string) {
    if (isReturningFocusRef.current) {
      isReturningFocusRef.current = false;
      return;
    }
    openMenu(itemId);
  }

  function handleMenuPointerEnter() {
    window.clearTimeout(closeTimerRef.current);
  }

  function handleMenuPointerLeave(event: PointerEvent) {
    // 키보드로 메뉴 안을 돌고 있으면 마우스가 나가도 열어 둔다(마우스로 누른 버튼의 포커스는 :focus-visible이 아니다)
    const focusedElement = document.activeElement;
    const isKeyboardFocusInside =
      event.currentTarget.contains(focusedElement) && focusedElement?.matches(":focus-visible");
    if (event.pointerType !== "mouse" || isKeyboardFocusInside) {
      return;
    }
    window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(closeMenu, CLOSE_DELAY_MS);
  }

  function handleMenuBlur(event: FocusEvent) {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      closeMenu();
    }
  }

  function handleMenuKeyDown(event: KeyboardEvent) {
    if (event.key !== "Escape" || !isOpen) {
      return;
    }
    // 안쪽 단계부터 하나씩 닫는다: 학년(학교급 접기) → 학교급(분야 접기) → 패널
    if (fieldSteps.collapseInnermostStep()) {
      return;
    }
    const returnTarget = activeItemId ? topItemElementsRef.current.get(activeItemId) : undefined;
    closeMenu();
    if (returnTarget && returnTarget !== document.activeElement) {
      isReturningFocusRef.current = true;
      returnTarget.focus();
    }
  }

  return {
    isOpen,
    activeItemId,
    fieldSteps,
    registerTopItem,
    handleItemPointerEnter,
    handleItemFocus,
    handleMenuPointerEnter,
    handleMenuPointerLeave,
    handleMenuBlur,
    handleMenuKeyDown,
  };
}
