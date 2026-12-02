// 첫 화면 1장 그림 — 말풍선 + 책 읽는 캐릭터(장식) + 기울어진 휴대폰 안 시선 분석 리포트 예시 화면 (SPEC 5-1, STYLE_GUIDE 8장)
// 캐릭터는 몸·반짝이 두 장을 같은 칸에 겹치고 몸만 흔든다(동작 줄이기 설정이면 멈춤, STYLE_GUIDE 7장)
// 1280 미만은 말풍선 → 리포트 화면만 보인다(기울기는 1024 이상). 글 칸이 좁아 캐릭터·휴대폰·라벨이 함께 들어가지 않으므로 캐릭터는 숨긴다
import Image from "next/image";

import { ReadingReportScreen } from "@/components/home/ReadingReportScreen";
import { TextLines } from "@/components/home/TextLines";
import { SERVICE_SLIDE } from "@/content/home";

// 원본 비율(788:712)에 가까운 짝수 칸 160×144. 1280 미만은 숨김
const CHARACTER_IMAGE_SIZES = "160px";

export function ReadingCharacterArt() {
  const { character, bubbleLines } = SERVICE_SLIDE;

  // 1280 이상은 캐릭터를 휴대폰 왼쪽 아래 앞(z-10)에 틀 가장자리만 겹쳐(-mr-1) 붙인다 — 오른쪽 반짝이가 지문 글자에 닿지 않는다.
  // 슬라이드 칸 밖은 잘리므로 왼쪽으로 내보내지 않고, 캐릭터를 작게 두어 오른쪽 라벨이 글 칸에 닿지 않게 한다
  return (
    <div className="mx-auto flex flex-col items-center gap-3 xl:flex-row xl:items-end xl:gap-0">
      <div className="relative z-10 flex flex-col items-center gap-3 xl:-mr-1 xl:items-start">
        <p className="relative rounded-xl bg-white px-4 py-3 text-center text-label text-primary shadow-card lg:text-body lg:font-bold xl:text-left">
          <TextLines lines={bubbleLines} />
          {/* 말풍선 꼬리 — 1280 미만은 아래 휴대폰을, 이상은 아래 캐릭터를 가리킨다 */}
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-white xl:left-12 xl:translate-x-0"
          />
        </p>
        <div aria-hidden="true" className="relative hidden h-36 w-40 xl:block">
          {/* 앉은 자리(아래 가운데)를 축으로 흔든다. 반짝이는 위에 겹쳐 두고 움직이지 않는다 */}
          <Image
            src={character.body.src}
            alt={character.body.alt}
            width={character.body.width}
            height={character.body.height}
            sizes={CHARACTER_IMAGE_SIZES}
            preload
            className="absolute inset-0 size-full origin-bottom object-contain motion-safe:animate-mascot-sway"
          />
          <Image
            src={character.sparkles.src}
            alt={character.sparkles.alt}
            width={character.sparkles.width}
            height={character.sparkles.height}
            sizes={CHARACTER_IMAGE_SIZES}
            preload
            className="absolute inset-0 size-full object-contain"
          />
        </div>
      </div>
      {/* 휴대폰과 틀 밖 라벨·화살표를 한 덩어리로 기울여 서로 어긋나지 않게 한다.
          1024 미만은 휴대폰 자체를 가운데 두고 오른쪽 라벨은 밖으로 내보낸다. 1024 이상은 오른쪽 여백이 라벨 자리.
          아래 여백은 휴대폰 아래 라벨 자리(띠에 닿지 않게) */}
      <div className="pb-8 lg:rotate-6 lg:pr-30">
        <ReadingReportScreen />
      </div>
    </div>
  );
}
