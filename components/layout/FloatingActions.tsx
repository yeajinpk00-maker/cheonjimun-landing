"use client";

// 오른쪽 아래 플로팅 버튼 묶음 — 천지문 챗봇(모든 페이지) + 맨 위로(`/`만) (SPEC 5장, STYLE_GUIDE 6장)
// 1280 미만은 콘텐츠(신청 폼 등)와 겹쳐 숨긴다. 오른쪽 16·라벨 좌우 8이면 1280에서도 콘텐츠 오른쪽 끝(1176)과 떨어진다. 챗봇은 기능이 없어 누르면 메뉴와 같은 "준비 중" 안내를 띄운다
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";

import { NoticeToast } from "@/components/ui/NoticeToast";
import { FLOATING_ACTIONS, HOME_PATH, SITE_LOGO_ID, UNAVAILABLE_MENU_NOTICE } from "@/content/site";
import { useIsPastFirstScreen } from "@/hooks/use-is-past-first-screen";
import { useTemporaryNotice } from "@/hooks/use-temporary-notice";
import { cn } from "@/lib/utils/cn";

const { chatbot, scrollTopLabel } = FLOATING_ACTIONS;

// 맨 위로 버튼이 사라질 때(첫 화면 도착) 포커스를 잃지 않게, 문서 처음(헤더 로고)으로 옮긴다
function focusSiteLogo() {
  document.getElementById(SITE_LOGO_ID)?.focus({ preventScroll: true });
}

export function FloatingActions() {
  const hasScrollTop = usePathname() === HOME_PATH;
  const isPastFirstScreen = useIsPastFirstScreen(hasScrollTop);
  const isScrollTopVisible = hasScrollTop && isPastFirstScreen;
  // 닫으면 이 페이지를 보는 동안만 숨긴다(저장하지 않음)
  const [isChatbotOpen, setIsChatbotOpen] = useState(true);
  const scrollTopButtonRef = useRef<HTMLButtonElement>(null);
  const { message, showNotice } = useTemporaryNotice();

  function handleChatbotClick() {
    showNotice(UNAVAILABLE_MENU_NOTICE);
  }

  function handleChatbotCloseClick() {
    setIsChatbotOpen(false);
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
      <div className="fixed right-4 bottom-6 z-10 hidden flex-col items-center gap-3 xl:flex">
        {isChatbotOpen && (
          <div className="flex flex-col items-center gap-2">
            {/* 버튼 이름과 같은 글자라 화면 낭독기에는 버튼 이름만 읽힌다 */}
            <p
              aria-hidden="true"
              className="rounded-full bg-white px-2 py-1 text-caption font-bold text-primary shadow-card"
            >
              {chatbot.label}
            </p>
            <div className="relative">
              <button
                type="button"
                aria-label={chatbot.label}
                onClick={handleChatbotClick}
                className="block size-16 overflow-hidden rounded-full bg-white shadow-card hover:inset-ring-2 hover:inset-ring-primary"
              >
                <Image
                  src={chatbot.image.src}
                  alt={chatbot.image.alt}
                  width={chatbot.image.width}
                  height={chatbot.image.height}
                  sizes="64px"
                  className="size-full object-cover"
                />
              </button>
              <button
                type="button"
                aria-label={chatbot.closeLabel}
                onClick={handleChatbotCloseClick}
                className="absolute -top-1 -right-1 flex size-6 items-center justify-center rounded-full bg-ink text-white hover:bg-ink-sub"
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
        {hasScrollTop && (
          // 첫 화면에서는 자리는 두고 숨겨(invisible) 챗봇 위치가 튀지 않고, 숨긴 동안은 Tab으로도 닿지 않는다
          <button
            ref={scrollTopButtonRef}
            type="button"
            aria-label={scrollTopLabel}
            onClick={handleScrollTopClick}
            className={cn(
              "flex size-12 items-center justify-center rounded-full bg-white text-primary shadow-card transition duration-150 ease-out hover:bg-primary-soft",
              isScrollTopVisible ? "opacity-100" : "invisible opacity-0",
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
              className="size-6"
            >
              <path d="M12 19V5M6 11l6-6 6 6" />
            </svg>
          </button>
        )}
      </div>
      <NoticeToast message={message} />
    </>
  );
}
