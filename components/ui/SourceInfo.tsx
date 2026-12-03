"use client";

// 출처 ⓘ — 작은 글(선택) + 정보 아이콘 버튼. 마우스를 올리거나·키보드로 포커스하거나·누르면 출처 말풍선을 띄운다 (STYLE_GUIDE 6장)
// 출처를 화면에 늘 드러내지 않으면서 필요할 때 확인할 수 있게 한다. Esc·바깥 누르기로 닫히고,
// 말풍선은 아이콘 오른쪽 끝에 맞춰 왼쪽으로 펼치되 화면 끝 8 안쪽으로 밀어 넣는다(--popover-shift)
import { useEffect, useId, useLayoutEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";

import type { SourceReference } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 말풍선이 화면 왼쪽·오른쪽 끝에서 떨어지는 최소 거리
const VIEWPORT_EDGE_GAP_PX = 8;

// 배경에 맞춘 작은 글·아이콘 색 — 연보라 위는 ink(작은 글 대비), 어두운(ink) 배경 위는 primary-soft
const SOURCE_INFO_TONE_CLASS_NAMES = {
  light: "text-ink",
  dark: "text-primary-soft",
} as const;

type SourceInfoProps = {
  // 아이콘 버튼 이름(화면 낭독기)
  buttonLabel: string;
  source: SourceReference;
  // 아이콘 왼쪽에 보이는 작은 글(없으면 아이콘만)
  label?: string;
  tone?: keyof typeof SOURCE_INFO_TONE_CLASS_NAMES;
  // 글 줄 안에 놓을 때의 세로 맞춤 등
  className?: string;
};

/** 말풍선이 화면 밖으로 나가면 안쪽으로 옮길 거리(px). 안에 있으면 0 */
function getPopoverShift(popover: HTMLElement): number {
  const rect = popover.getBoundingClientRect();
  const viewportWidth = document.documentElement.clientWidth;
  if (rect.left < VIEWPORT_EDGE_GAP_PX) {
    return VIEWPORT_EDGE_GAP_PX - rect.left;
  }
  if (rect.right > viewportWidth - VIEWPORT_EDGE_GAP_PX) {
    return viewportWidth - VIEWPORT_EDGE_GAP_PX - rect.right;
  }
  return 0;
}

function InfoIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className="size-4"
    >
      <circle cx="8" cy="8" r="6.5" />
      <path d="M8 7.5v3.5" />
      <circle cx="8" cy="5" r="0.5" fill="currentColor" />
    </svg>
  );
}

export function SourceInfo({ buttonLabel, source, label, tone = "light", className }: SourceInfoProps) {
  const [isOpen, setIsOpen] = useState(false);
  const popoverId = useId();
  const rootRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLSpanElement>(null);
  // 마우스를 올려 연 말풍선은 마우스가 떠나면 닫고, 누르거나 포커스로 연 말풍선은 Esc·바깥 누르기까지 둔다
  const isOpenedByHoverRef = useRef(false);

  useLayoutEffect(() => {
    const popover = popoverRef.current;
    if (!isOpen || !popover) {
      return;
    }
    popover.style.setProperty("--popover-shift", "0px");
    popover.style.setProperty("--popover-shift", `${getPopoverShift(popover)}px`);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleDocumentPointerDown(event: globalThis.PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleDocumentKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handleDocumentPointerDown);
    document.addEventListener("keydown", handleDocumentKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handleDocumentPointerDown);
      document.removeEventListener("keydown", handleDocumentKeyDown);
    };
  }, [isOpen]);

  function handleRootPointerEnter(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType === "mouse" && !isOpen) {
      isOpenedByHoverRef.current = true;
      setIsOpen(true);
    }
  }

  function handleRootPointerLeave(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType === "mouse" && isOpenedByHoverRef.current) {
      isOpenedByHoverRef.current = false;
      setIsOpen(false);
    }
  }

  function handleButtonClick() {
    // 마우스로 올려 이미 열린 말풍선을 누르면 닫지 않고 그대로 둔다(마우스가 떠나도 유지)
    if (isOpenedByHoverRef.current) {
      isOpenedByHoverRef.current = false;
      return;
    }
    setIsOpen((previous) => !previous);
  }

  function handleButtonFocus(event: FocusEvent<HTMLButtonElement>) {
    // 키보드 포커스만 연다 — 마우스·터치로 누를 때 생기는 포커스는 누르기(click)가 처리한다
    if (event.currentTarget.matches(":focus-visible")) {
      setIsOpen(true);
    }
  }

  function handleRootBlur(event: FocusEvent<HTMLSpanElement>) {
    if (!rootRef.current?.contains(event.relatedTarget as Node | null)) {
      isOpenedByHoverRef.current = false;
      setIsOpen(false);
    }
  }

  return (
    <span
      ref={rootRef}
      onPointerEnter={handleRootPointerEnter}
      onPointerLeave={handleRootPointerLeave}
      onBlur={handleRootBlur}
      className={cn(
        "relative inline-flex items-center gap-1 text-caption",
        SOURCE_INFO_TONE_CLASS_NAMES[tone],
        className,
      )}
    >
      {label}
      {/* 아이콘은 16이지만 누르는 영역은 사방 14를 넓혀 44로 둔다(배치 크기는 그대로) */}
      <button
        ref={buttonRef}
        type="button"
        aria-label={buttonLabel}
        aria-expanded={isOpen}
        aria-controls={popoverId}
        onClick={handleButtonClick}
        onFocus={handleButtonFocus}
        className="relative inline-flex cursor-pointer rounded-full after:absolute after:-inset-3.5"
      >
        <InfoIcon />
      </button>
      {isOpen && (
        <span
          ref={popoverRef}
          id={popoverId}
          className="absolute right-0 bottom-full z-30 mb-2 block w-64 translate-x-(--popover-shift) rounded-lg bg-white p-3 text-left text-caption text-ink shadow-card"
        >
          출처: {source.outlet}
          {source.title && (
            <>
              {" — "}
              {source.href ? (
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-primary underline"
                >
                  {source.title}
                  <span className="sr-only"> (새 탭에서 열림)</span>
                </a>
              ) : (
                source.title
              )}
            </>
          )}
          {source.date && ` (${source.date})`}
        </span>
      )}
    </span>
  );
}
