"use client";

// 앱 받기 버튼 + 스토어 선택 창 — 헤더·첫 화면·마지막 CTA가 같이 쓴다 (SPEC 5장, STYLE_GUIDE 6장)
// 버튼을 누르면 768 이상은 바로 아래 팝오버, 미만은 화면 아래에서 올라오는 바텀시트(role="dialog")로 Google Play / App Store를 고른다.
// 시트는 장 트랙(translate)·잘림(overflow) 안에서도 화면 기준으로 깔리도록 body에 그린다(createPortal)
import { useId } from "react";
import { createPortal } from "react-dom";

import { AppStoreList } from "@/components/ui/AppStoreList";
import {
  BUTTON_BASE_CLASS_NAME,
  BUTTON_SHAPE_CLASS_NAMES,
  BUTTON_VARIANT_CLASS_NAMES,
} from "@/components/ui/button-class-names";
import { APP_DOWNLOAD_MENU } from "@/content/site";
import { useAppDownloadMenu } from "@/hooks/use-app-download-menu";
import { cn } from "@/lib/utils/cn";

// 팝오버를 트리거의 어느 끝에 맞출지 — 헤더 CTA는 화면 오른쪽 끝이라 오른쪽(end)에 맞춘다
const POPOVER_ALIGN_CLASS_NAMES = {
  start: "left-0",
  end: "right-0",
} as const;

type AppDownloadMenuProps = {
  label: string;
  align?: keyof typeof POPOVER_ALIGN_CLASS_NAMES;
  // 버튼·팝오버 묶음의 배치(부모 flex 안 크기 등)
  className?: string;
  // 버튼 자체의 크기·글자 덮어쓰기
  buttonClassName?: string;
};

export function AppDownloadMenu({ label, align = "start", className, buttonClassName }: AppDownloadMenuProps) {
  const { mode, isOpen, rootRef, panelRef, triggerRef, handleTriggerClick, handleRootBlur, handleCloseClick } =
    useAppDownloadMenu();
  const panelId = useId();
  const titleId = useId();
  const descriptionId = useId();

  return (
    // grid: 부모가 늘이면(마지막 CTA 768 미만 세로 배치) 버튼도 같은 폭으로 늘어난다
    <div ref={rootRef} onBlur={handleRootBlur} className={cn("relative grid", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={handleTriggerClick}
        className={cn(
          BUTTON_BASE_CLASS_NAME,
          BUTTON_VARIANT_CLASS_NAMES.primary,
          BUTTON_SHAPE_CLASS_NAMES.pill,
          "cursor-pointer",
          buttonClassName,
        )}
      >
        {label}
        <span aria-hidden="true">{isOpen ? "▴" : "▾"}</span>
      </button>

      {mode === "popover" && (
        <div
          ref={panelRef}
          id={panelId}
          className={cn(
            "absolute top-full z-30 mt-2 w-72 rounded-lg border border-line bg-white p-2 shadow-card motion-safe:animate-popover-fade-in",
            POPOVER_ALIGN_CLASS_NAMES[align],
          )}
        >
          <AppStoreList onStoreSelect={handleCloseClick} />
        </div>
      )}

      {mode === "sheet" &&
        createPortal(
          // 배경(ink 70%)을 누르면 바깥 누름으로 닫힌다(useAppDownloadMenu)
          <div className="fixed inset-0 z-50 flex items-end bg-ink/70 motion-safe:animate-popover-fade-in">
            <div
              ref={panelRef}
              id={panelId}
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              aria-describedby={descriptionId}
              className="flex w-full flex-col gap-4 rounded-t-xl bg-white px-5 pt-6 pb-safe-5 motion-safe:animate-sheet-slide-up"
            >
              <div className="flex flex-col gap-1">
                <h2 id={titleId} className="text-title-2 text-ink">
                  {APP_DOWNLOAD_MENU.title}
                </h2>
                <p id={descriptionId} className="text-body text-ink-sub">
                  {APP_DOWNLOAD_MENU.description}
                </p>
              </div>
              <AppStoreList onStoreSelect={handleCloseClick} />
              <button
                type="button"
                onClick={handleCloseClick}
                className={cn(
                  BUTTON_BASE_CLASS_NAME,
                  BUTTON_VARIANT_CLASS_NAMES.secondary,
                  BUTTON_SHAPE_CLASS_NAMES.pill,
                  "cursor-pointer",
                )}
              >
                {APP_DOWNLOAD_MENU.closeLabel}
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
