// 첫 화면 1장 그림 — 말풍선 + 책 읽는 캐릭터(장식) + 기울어진 휴대폰 안 시선 분석 리포트 예시 화면 (SPEC 5-1, STYLE_GUIDE 8장)
// 1280 이상은 캐릭터가 휴대폰 왼쪽, 1024 미만은 작은 캐릭터가 휴대폰 왼쪽 아래에 틀 가장자리만 겹친다.
// 1024~1279는 글 칸이 좁아 캐릭터·휴대폰·라벨이 함께 들어가지 않으므로 캐릭터를 숨긴다(기울기는 1024 이상).
// 768 미만은 첫 화면을 한 화면에 담으려고 말풍선을 휴대폰 왼쪽 위에 두고 휴대폰·작은 캐릭터를 통째로 65%로 줄인다(zoom)
import { ReadingMascot } from "@/components/home/ReadingMascot";
import { ReadingReportScreen } from "@/components/home/ReadingReportScreen";
import { TextLines } from "@/components/home/TextLines";
import { SERVICE_SLIDE } from "@/content/home";

// 원본 비율(788:712)에 가까운 짝수 칸 — 1280 이상 160×144, 1024 미만 96×88
const DESKTOP_CHARACTER_SIZES = "160px";
const MOBILE_CHARACTER_SIZES = "96px";

export function ReadingCharacterArt() {
  const { bubbleLines } = SERVICE_SLIDE;

  // 1280 이상은 캐릭터를 휴대폰 왼쪽 아래 앞(z-10)에 틀 가장자리만 겹쳐(-mr-1) 붙인다 — 오른쪽 반짝이가 지문 글자에 닿지 않는다.
  // 슬라이드 칸 밖은 잘리므로 왼쪽으로 내보내지 않고, 캐릭터를 작게 두어 오른쪽 라벨이 글 칸에 닿지 않게 한다
  return (
    <div className="mx-auto flex flex-col items-center gap-3 max-md:flex-row max-md:items-start max-lg:mt-auto xl:flex-row xl:items-end xl:gap-0">
      <div className="relative z-10 flex flex-col items-center gap-3 xl:-mr-1 xl:items-start">
        <p className="relative rounded-xl bg-white px-4 py-3 text-center text-label text-primary shadow-card max-md:px-3 max-md:py-2 max-md:text-caption max-md:font-bold lg:text-body lg:font-bold xl:text-left">
          <TextLines lines={bubbleLines} />
          {/* 말풍선 꼬리 — 768 미만은 오른쪽 휴대폰을, 768~1279는 아래 휴대폰을, 이상은 아래 캐릭터를 가리킨다 */}
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-white max-md:top-1/2 max-md:-right-1 max-md:bottom-auto max-md:left-auto max-md:translate-x-0 max-md:-translate-y-1/2 xl:left-12 xl:translate-x-0"
          />
        </p>
        <ReadingMascot className="relative hidden h-36 w-40 xl:block" sizes={DESKTOP_CHARACTER_SIZES} />
      </div>
      {/* 휴대폰과 틀 밖 라벨·화살표를 한 덩어리로 기울여 서로 어긋나지 않게 한다.
          1024 미만은 휴대폰 자체를 가운데 두고 오른쪽 라벨은 밖으로 내보낸다. 1024 이상은 오른쪽 여백이 라벨 자리.
          아래 여백은 휴대폰 아래 라벨 자리(띠에 닿지 않게).
          768 미만은 오른쪽 라벨이 틀 밖에 온전히 나가도록 오른쪽 64를 비워 그림 묶음을 왼쪽으로 옮긴다(360에서도 화면 안) */}
      <div className="relative pb-8 max-md:zoom-65 max-md:pr-16 lg:rotate-6 lg:pr-30">
        <ReadingReportScreen />
        {/* 1024 미만 캐릭터 — 휴대폰 왼쪽 아래 앞에 틀 가장자리만 20 겹친다(틀 8 + 안쪽 여백 16 안이라 지문 글자에 닿지 않음).
            휴대폰 왼쪽에 이미 칸이 있어 휴대폰은 가운데 그대로 둔다(옮기면 오른쪽 라벨 여유가 줄어든다) */}
        <ReadingMascot className="absolute bottom-8 -left-19 h-22 w-24 lg:hidden" sizes={MOBILE_CHARACTER_SIZES} />
      </div>
    </div>
  );
}
