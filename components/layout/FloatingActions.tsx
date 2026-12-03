"use client";

// 오른쪽 아래 플로팅 버튼 묶음 — 천지문 챗봇(모든 페이지) + 맨 위로(1280 이상은 `/`만, 1024 미만은 모든 페이지) (SPEC 5장, STYLE_GUIDE 6장)
// 1280 이상은 라벨 + 64 챗봇 + 48 맨 위로. 오른쪽 16·라벨 좌우 8이면 1280에서도 콘텐츠 오른쪽 끝(1176)과 떨어진다.
// 1024 미만은 작은 "챗봇" 라벨 + 52 챗봇 + 36 맨 위로. 맨 위로는 오른쪽 아래(안전 영역 위)에 고정이고, 챗봇의 기본 자리는 그 바로 위(사이 12).
// 챗봇만 끌 수 있다(8px 넘게 움직이면 바로) — 놓은 자리에 머물고, 끄는 동안 아래 가운데에 나타나는 닫기 영역에 놓으면 닫힌다.
// 1024 미만은 첫 화면에서는 묶음 전체(챗봇 포함)를 숨겨 첫 화면 띠를 가리지 않고, 첫 화면 높이의 절반을 넘게 내리면 보인다(맨 위로와 같은 규칙).
// 끌어 옮긴 자리는 CSS 변수로 남아 다시 나타날 때도 그 자리다. 신청 폼이 화면에 보이는 동안도 숨겨 입력칸·신청하기 버튼을 가리지 않는다. 1024~1279는 콘텐츠와 겹쳐 숨긴다. 챗봇은 기능이 없어 누르면 메뉴와 같은 "준비 중" 안내를 띄운다
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

import { NoticeToast } from "@/components/ui/NoticeToast";
import { APPLY_SECTION_ID } from "@/content/event";
import { FLOATING_ACTIONS, HOME_PATH, SITE_LOGO_ID, UNAVAILABLE_MENU_NOTICE } from "@/content/site";
import { useDragToPlace } from "@/hooks/use-drag-to-place";
import { useIsInView } from "@/hooks/use-is-in-view";
import { useIsPastFirstScreen } from "@/hooks/use-is-past-first-screen";
import { useTemporaryNotice } from "@/hooks/use-temporary-notice";
import { cn } from "@/lib/utils/cn";

const { chatbot, scrollTopLabel } = FLOATING_ACTIONS;

// 맨 위로 버튼이 사라질 때(첫 화면 도착) 포커스를 잃지 않게, 문서 처음(헤더 로고)으로 옮긴다
function focusSiteLogo() {
  document.getElementById(SITE_LOGO_ID)?.focus({ preventScroll: true });
}

export function FloatingActions() {
  const pathname = usePathname();
  // 데스크톱은 기존대로 `/`에만 두고, 1024 미만은 모든 페이지에 둔다(다른 페이지는 lg:hidden)
  const isDesktopScrollTopPage = pathname === HOME_PATH;
  const isApplyFormInView = useIsInView(`#${APPLY_SECTION_ID} form`, pathname);
  const isScrollTopVisible = useIsPastFirstScreen();
  // 1024 미만은 챗봇도 맨 위로와 같이 첫 화면을 지나야 보인다
  const isMobileGroupVisible = isScrollTopVisible && !isApplyFormInView;
  // 닫으면 이 페이지를 보는 동안만 숨긴다(저장하지 않음)
  const [isChatbotOpen, setIsChatbotOpen] = useState(true);
  const scrollTopButtonRef = useRef<HTMLButtonElement>(null);
  const { message, showNotice } = useTemporaryNotice();
  const { isDragging, isOverDropZone, targetRef, dropZoneRef, consumeDragClick, resetPosition, targetHandlers } =
    useDragToPlace(closeChatbot);

  function handleChatbotClick() {
    if (consumeDragClick()) {
      return;
    }
    showNotice(UNAVAILABLE_MENU_NOTICE);
  }

  function closeChatbot() {
    setIsChatbotOpen(false);
    // 다시 열 일은 없지만 옮긴 자리 값(CSS 변수)을 지워 둔다
    resetPosition();
    // 닫은 버튼에 있던 포커스를 다음 버튼(맨 위로)으로, 없으면 문서 처음으로 옮긴다
    if (isScrollTopVisible) {
      scrollTopButtonRef.current?.focus();
    } else {
      focusSiteLogo();
    }
  }

  function handleScrollTopClick() {
    // 이동 방식은 html의 scroll-behavior를 따른다(평소 smooth, 동작 줄이기 설정이면 즉시)
    window.scrollTo({ top: 0 });
    focusSiteLogo();
  }

  return (
    <>
      {/* 끄는 중에는 다른 화면 요소 위로 올리고(z-30), 닫기 영역(z-40)은 그보다 위라 챗봇이 겹쳐도 × 가 보인다 */}
      <div
        className={cn(
          "fixed right-4 bottom-safe-4 flex flex-col items-center gap-3 lg:hidden xl:bottom-6 xl:flex",
          isDragging ? "z-30" : "z-10",
          !isMobileGroupVisible && "max-lg:invisible",
        )}
      >
        {isChatbotOpen && (
          // 끄는 동안 [라벨 + 챗봇]만 손가락을 따라가고(CSS 변수 --drag-x/y) 놓은 자리에 머문다.
          // 옮겨도 원래 칸은 남아 아래 맨 위로 버튼은 제자리(오른쪽 아래)다
          <div
            ref={targetRef}
            className={cn(
              "flex flex-col items-center gap-2 max-lg:translate-x-(--drag-x) max-lg:translate-y-(--drag-y)",
              !isDragging && "max-lg:transition-transform max-lg:duration-150 max-lg:ease-out",
            )}
          >
            {/* 버튼 이름과 같은 글자라 화면 낭독기에는 버튼 이름만 읽힌다 */}
            <p
              aria-hidden="true"
              className="hidden rounded-full bg-white px-2 py-1 text-caption font-bold text-primary shadow-card xl:block"
            >
              {chatbot.label}
            </p>
            <p
              aria-hidden="true"
              className="rounded-full bg-white px-2 py-0.5 text-caption font-bold text-primary shadow-card lg:hidden"
            >
              {chatbot.mobileLabel}
            </p>
            <div className={cn("relative transition-transform duration-150 ease-out", isDragging && "scale-110")}>
              <button
                type="button"
                aria-label={chatbot.label}
                onClick={handleChatbotClick}
                {...targetHandlers}
                className="block size-13 touch-manipulation overflow-hidden rounded-full bg-white shadow-card select-none hover:inset-ring-2 hover:inset-ring-primary max-lg:touch-none xl:size-16"
              >
                <Image
                  src={chatbot.image.src}
                  alt={chatbot.image.alt}
                  width={chatbot.image.width}
                  height={chatbot.image.height}
                  sizes="64px"
                  draggable={false}
                  className="size-full object-cover"
                />
              </button>
              <button
                type="button"
                aria-label={chatbot.closeLabel}
                onClick={closeChatbot}
                className={cn(
                  "absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-ink text-white hover:bg-ink-sub",
                  isDragging && "invisible",
                )}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  className="size-3"
                >
                  <path d="M3 3l6 6M9 3l-6 6" />
                </svg>
              </button>
            </div>
          </div>
        )}
        {/* 첫 화면에서는 자리는 두고 숨겨(invisible) 챗봇 위치가 튀지 않고, 숨긴 동안은 Tab으로도 닿지 않는다.
            챗봇을 끌어 옮겨도 따라가지 않고 오른쪽 아래에 고정이다 */}
        <button
          ref={scrollTopButtonRef}
          type="button"
          aria-label={scrollTopLabel}
          onClick={handleScrollTopClick}
          className={cn(
            "flex size-9 items-center justify-center rounded-full bg-white text-primary shadow-card transition duration-150 ease-out hover:bg-primary-soft xl:size-12",
            isScrollTopVisible ? "opacity-100" : "invisible opacity-0",
            !isDesktopScrollTopPage && "lg:hidden",
          )}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-5 xl:size-6"
          >
            <path d="M12 19V5M6 11l6-6 6 6" />
          </svg>
        </button>
      </div>
      {isDragging && (
        // 끄는 동안만 보이는 닫기 영역 — 포인터 전용 동작이라 화면 낭독기에는 숨기고, 작은 닫기 버튼이 같은 일을 한다
        <div
          ref={dropZoneRef}
          aria-hidden="true"
          className={cn(
            "fixed bottom-safe-4 left-1/2 z-40 flex size-14 -translate-x-1/2 items-center justify-center rounded-full text-white shadow-card transition duration-150 ease-out",
            isOverDropZone ? "scale-125 bg-ink" : "bg-ink/70",
          )}
        >
          <svg
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="size-5"
          >
            <path d="M3 3l6 6M9 3l-6 6" />
          </svg>
        </div>
      )}
      <NoticeToast message={message} />
    </>
  );
}
