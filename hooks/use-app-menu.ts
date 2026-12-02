// 헤더 펼침 메뉴의 열림 상태 — 마우스·포커스로 열고, 마우스 이탈(지연)·포커스 이탈·Esc로 닫는다 (SPEC 5장, STYLE_GUIDE 6장)
// 1024 미만은 상위 메뉴를 눌러 그 메뉴의 하위 목록 하나만 펼치고, 다시 누름·바깥 누름·Esc로 닫는다(모바일 패널).
// 탐색 분야의 학교급 → 학년 2단계는 useMenuFieldSteps가 맡고, 패널이 닫히면 함께 접히며 Esc는 안쪽 단계부터 닫는다
import { useEffect, useRef, useState } from "react";
import type { FocusEvent, KeyboardEvent, PointerEvent } from "react";

import { useMenuFieldSteps } from "@/hooks/use-menu-field-steps";

// 메뉴 영역(nav, AppMenu의 data-app-menu) — 모바일 패널이 열렸을 때 바깥 누름을 가려낸다
const APP_MENU_AREA_SELECTOR = "[data-app-menu]";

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
  // 모바일 패널에 펼친 상위 메뉴(데스크톱에서는 늘 null)
  const [mobileOpenItemId, setMobileOpenItemId] = useState<string | null>(null);
  const fieldSteps = useMenuFieldSteps();
  const closeTimerRef = useRef<number | undefined>(undefined);
  const topItemElementsRef = useRef(new Map<string, HTMLElement>());
  // Esc로 닫은 뒤 상위 메뉴로 포커스를 돌려줄 때, 그 포커스로 메뉴가 다시 열리지 않게 한다
  const isReturningFocusRef = useRef(false);

  useEffect(() => () => window.clearTimeout(closeTimerRef.current), []);

  // 모바일 패널이 열려 있을 때 메뉴 밖을 누르면 닫는다(터치는 버튼에 포커스가 가지 않는 브라우저가 있어 blur만으로는 부족하다)
  useEffect(() => {
    if (!mobileOpenItemId) {
      return;
    }
    function handleDocumentPointerDown(event: globalThis.PointerEvent) {
      if (!(event.target as Element).closest(APP_MENU_AREA_SELECTOR)) {
        closeMobilePanel();
      }
    }
    document.addEventListener("pointerdown", handleDocumentPointerDown);
    return () => document.removeEventListener("pointerdown", handleDocumentPointerDown);
    // closeMobilePanel은 상태 setter만 써서 렌더마다 새로 만들어도 동작이 같다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobileOpenItemId]);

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

  function closeMobilePanel() {
    setMobileOpenItemId(null);
    fieldSteps.resetSteps();
  }

  /**
   * 상위 메뉴(버튼)를 눌렀을 때 — 데스크톱은 준비 중 안내(onUnavailable),
   * 모바일은 하위 목록이 있으면 그 패널을 펼치거나(다른 메뉴면 바꿔서) 같은 메뉴면 닫는다
   */
  function handleItemClick(itemId: string, hasSubItems: boolean, onUnavailable: () => void) {
    if (isDesktopViewport() || !hasSubItems) {
      onUnavailable();
      return;
    }
    fieldSteps.resetSteps();
    setMobileOpenItemId((current) => (current === itemId ? null : itemId));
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
    // relatedTarget이 없으면(포커스가 문서 밖·빈 곳) 모바일 패널은 바깥 누름 처리에 맡긴다 — 패널 안 탭에서 포커스가 사라지는 브라우저가 있다
    if (!event.currentTarget.contains(event.relatedTarget)) {
      closeMenu();
      if (event.relatedTarget) {
        closeMobilePanel();
      }
    }
  }

  function handleMenuKeyDown(event: KeyboardEvent) {
    const openItemId = isOpen ? activeItemId : mobileOpenItemId;
    if (event.key !== "Escape" || !openItemId) {
      return;
    }
    // 안쪽 단계부터 하나씩 닫는다: 학년(학교급 접기) → 학교급(분야 접기) → 패널
    if (fieldSteps.collapseInnermostStep()) {
      return;
    }
    const returnTarget = topItemElementsRef.current.get(openItemId);
    closeMenu();
    closeMobilePanel();
    if (returnTarget && returnTarget !== document.activeElement) {
      isReturningFocusRef.current = true;
      returnTarget.focus();
    }
  }

  return {
    isOpen,
    activeItemId,
    mobileOpenItemId,
    fieldSteps,
    registerTopItem,
    handleItemClick,
    handleItemPointerEnter,
    handleItemFocus,
    handleMenuPointerEnter,
    handleMenuPointerLeave,
    handleMenuBlur,
    handleMenuKeyDown,
  };
}
