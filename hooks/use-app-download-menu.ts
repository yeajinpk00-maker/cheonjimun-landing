// 앱 받기 선택 창의 열림 상태 — 768 이상은 트리거 아래 팝오버(비모달), 미만은 바텀시트(모달)로 연다 (SPEC 5장, STYLE_GUIDE 6장)
// 열면 첫 항목으로 포커스를 옮기고, Esc·바깥 누름으로 닫으면 트리거로 돌려준다.
// 팝오버는 포커스를 가두지 않고 Tab으로 밖에 나가면 닫는다. 시트는 열린 동안 포커스를 안에 가두고 뒤 페이지 스크롤을 잠근다
import { type FocusEvent, useEffect, useRef, useState } from "react";

// 팝오버를 쓰는 폭(md). 그보다 좁으면 바텀시트
const POPOVER_MEDIA_QUERY = "(min-width: 768px)";

// html에 붙이면 globals.css 규칙이 뒤 페이지 스크롤(스냅 스크롤 포함)을 막는다
const SCROLL_LOCK_ATTRIBUTE = "data-scroll-locked";

const FOCUSABLE_SELECTOR = "a[href], button:not([disabled]), input, select, textarea, [tabindex]";

export type AppDownloadMenuMode = "popover" | "sheet";

// 지금 열린 선택 창을 닫는 함수 — 페이지에 선택 창이 여러 개(헤더·첫 화면·마지막 CTA)라 새 창이 열리면 앞의 창을 닫는다
let closeOpenedMenu: (() => void) | null = null;

function getMenuMode(): AppDownloadMenuMode {
  return window.matchMedia?.(POPOVER_MEDIA_QUERY).matches ? "popover" : "sheet";
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return [...container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)];
}

/** 열림 방식(닫히면 null)과 트리거·팝오버 묶음·패널 ref, 트리거·묶음·닫기(스토어 링크 포함)에 붙일 핸들러를 돌려준다 */
export function useAppDownloadMenu() {
  const [mode, setMode] = useState<AppDownloadMenuMode | null>(null);
  // 트리거와 팝오버를 감싼 묶음(시트는 body에 따로 그려 이 안에 없다)
  const rootRef = useRef<HTMLDivElement>(null);
  // 팝오버 또는 시트 패널
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const isOpen = mode !== null;

  // 연 뒤 첫 항목(스토어 링크)으로 포커스를 옮긴다
  useEffect(() => {
    if (mode) {
      panelRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus();
    }
  }, [mode]);

  // 한 번에 하나만 — 열리면 앞서 열린 다른 선택 창을 닫고 자신을 등록한다
  useEffect(() => {
    if (!isOpen) {
      return;
    }
    const closeThisMenu = () => setMode(null);
    closeOpenedMenu?.();
    closeOpenedMenu = closeThisMenu;
    return () => {
      if (closeOpenedMenu === closeThisMenu) {
        closeOpenedMenu = null;
      }
    };
  }, [isOpen]);

  // 시트가 열린 동안만 뒤 페이지 스크롤을 잠근다
  useEffect(() => {
    if (mode !== "sheet") {
      return;
    }
    document.documentElement.setAttribute(SCROLL_LOCK_ATTRIBUTE, "");
    return () => document.documentElement.removeAttribute(SCROLL_LOCK_ATTRIBUTE);
  }, [mode]);

  useEffect(() => {
    if (!mode) {
      return;
    }

    function closeAndReturnFocus() {
      setMode(null);
      triggerRef.current?.focus();
    }

    // 바깥을 누르면 닫는다. 누른 곳이 포커스를 받는 요소가 아니면(빈 곳·시트 배경) 트리거로 포커스를 돌려준다 —
    // 누름의 기본 동작이 포커스를 먼저 빼므로, 그 뒤에(다음 차례) 옮긴다
    function handleDocumentPointerDown(event: PointerEvent) {
      const target = event.target as Element;
      if (rootRef.current?.contains(target) || panelRef.current?.contains(target)) {
        return;
      }
      setMode(null);
      if (!target.closest(FOCUSABLE_SELECTOR)) {
        window.setTimeout(() => triggerRef.current?.focus());
      }
    }

    function handleDocumentKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeAndReturnFocus();
        return;
      }
      // 시트는 Tab·Shift+Tab이 시트 안에서만 돌게 한다(처음 ↔ 끝)
      const panel = panelRef.current;
      if (mode !== "sheet" || event.key !== "Tab" || !panel) {
        return;
      }
      const focusableElements = getFocusableElements(panel);
      const first = focusableElements[0];
      const last = focusableElements.at(-1);
      if (event.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
        event.preventDefault();
        first?.focus();
      }
    }

    // 열린 채로 폭이 md 경계를 넘으면(회전 등) 보이는 모양과 어긋나므로 닫는다
    const mediaQueryList = window.matchMedia?.(POPOVER_MEDIA_QUERY);
    const handleMediaChange = () => setMode(null);

    document.addEventListener("pointerdown", handleDocumentPointerDown);
    document.addEventListener("keydown", handleDocumentKeyDown);
    mediaQueryList?.addEventListener?.("change", handleMediaChange);
    return () => {
      document.removeEventListener("pointerdown", handleDocumentPointerDown);
      document.removeEventListener("keydown", handleDocumentKeyDown);
      mediaQueryList?.removeEventListener?.("change", handleMediaChange);
    };
  }, [mode]);

  function handleTriggerClick() {
    setMode(isOpen ? null : getMenuMode());
  }

  // 팝오버는 비모달 — Tab으로 포커스가 묶음(트리거 + 팝오버) 밖으로 나가면 닫는다
  function handleRootBlur(event: FocusEvent<HTMLDivElement>) {
    if (mode === "popover" && !rootRef.current?.contains(event.relatedTarget as Node | null)) {
      setMode(null);
    }
  }

  // 시트의 "닫기" 버튼, 그리고 스토어를 고른 뒤(새 탭으로 열림) — 할 일을 마쳐 닫고 트리거로 포커스를 돌려준다
  function handleCloseClick() {
    setMode(null);
    triggerRef.current?.focus();
  }

  return {
    mode,
    isOpen,
    rootRef,
    panelRef,
    triggerRef,
    handleTriggerClick,
    handleRootBlur,
    handleCloseClick,
  };
}
