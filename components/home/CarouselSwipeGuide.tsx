// 첫 화면 캐러셀 스와이프 안내(1024 미만) — 장 가운데 원형 손 아이콘이 오른쪽→왼쪽으로 한 번 쓸고 아래에 문구가 잠깐 보인다 (STYLE_GUIDE 7장)
// 장 위에 떠 있는 장식이라 누르기를 막지 않고(pointer-events-none), 화면 낭독기에는 캐러셀의 숨김 문장이 대신 알린다
import { SwipeHandIcon } from "@/components/home/home-icons";

type CarouselSwipeGuideProps = {
  label: string;
};

export function CarouselSwipeGuide({ label }: CarouselSwipeGuideProps) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col items-center gap-2 motion-safe:animate-carousel-swipe-guide lg:hidden"
    >
      {/* 흰 휴대폰 화면 위에 놓여도 보이게 primary 면 + 흰 손. 동작 줄이기 설정이면 움직이는 손 없이 문구만 보인다 */}
      <span className="flex size-14 items-center justify-center rounded-full bg-primary text-white shadow-card motion-reduce:hidden motion-safe:animate-carousel-swipe-guide-hand">
        <SwipeHandIcon className="size-7" />
      </span>
      <span className="rounded-full bg-ink/80 px-3 py-1 text-label text-white">{label}</span>
    </div>
  );
}
