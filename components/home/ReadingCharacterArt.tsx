// 첫 화면 1장 그림 — 말풍선 + 책 읽는 캐릭터(장식) + 휴대폰 안 시선 분석 리포트 예시 화면 (SPEC 5-1, STYLE_GUIDE 8장)
// 캐릭터는 몸·반짝이 두 장을 같은 칸에 겹치고 몸만 흔든다(동작 줄이기 설정이면 멈춤, STYLE_GUIDE 7장)
// 1024 미만은 말풍선 → 리포트 화면만 보인다. 휴대폰 글자를 가리지 않게 캐릭터는 숨긴다
import Image from "next/image";

import { ReadingReportScreen } from "@/components/home/ReadingReportScreen";
import { TextLines } from "@/components/home/TextLines";
import { SERVICE_SLIDE } from "@/content/home";

// 원본 비율(788:712)에 가까운 짝수 칸(데스크톱 248×224, 가장 낮은 화면 192×176). 1024 미만은 숨김
const CHARACTER_IMAGE_SIZES = "248px";

export function ReadingCharacterArt() {
  const { character, bubbleLines } = SERVICE_SLIDE;

  // 데스크톱은 캐릭터 칸 오른쪽을 휴대폰 뒤로 겹쳐(-mr-16) 글 칸 폭 안에 둘이 함께 들어가게 한다
  return (
    <div className="mx-auto flex flex-col items-center gap-3 lg:flex-row lg:items-end lg:gap-0">
      <div className="flex flex-col items-center gap-3 lg:-mr-16 lg:items-start">
        <p className="relative rounded-xl bg-white px-4 py-3 text-center text-label text-primary shadow-card lg:text-left lg:text-body lg:font-bold">
          <TextLines lines={bubbleLines} />
          {/* 말풍선 꼬리 — 모바일은 아래 휴대폰을, 데스크톱은 아래 캐릭터를 가리킨다 */}
          <span
            aria-hidden="true"
            className="absolute -bottom-1 left-1/2 size-3 -translate-x-1/2 rotate-45 bg-white lg:left-12 lg:translate-x-0"
          />
        </p>
        <div aria-hidden="true" className="relative hidden h-56 w-62 lg:block screen-shorter:h-44 screen-shorter:w-48">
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
      <div className="relative z-10">
        <ReadingReportScreen />
      </div>
    </div>
  );
}
