// 잠깐 보였다 사라지는 안내 알약 — 화면 아래 가운데에 띄운다. 헤더 메뉴와 챗봇의 "준비 중" 안내가 함께 쓴다 (STYLE_GUIDE 6장)
// 안내 영역(role="status")은 항상 문서에 두고 글자만 바꿔야 화면 낭독기가 새 안내를 읽는다
import { cn } from "@/lib/utils/cn";

type NoticeToastProps = {
  message: string;
};

export function NoticeToast({ message }: NoticeToastProps) {
  return (
    <p
      role="status"
      className={cn(
        "pointer-events-none fixed bottom-6 left-1/2 z-20 -translate-x-1/2 rounded-full bg-ink px-4 py-2 text-label whitespace-nowrap text-white transition-opacity duration-150 ease-out",
        message ? "opacity-100" : "opacity-0",
      )}
    >
      {message}
    </p>
  );
}
