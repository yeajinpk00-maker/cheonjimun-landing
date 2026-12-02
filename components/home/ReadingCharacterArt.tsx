// 첫 화면 1장 그림 — 말풍선 + 책 읽는 캐릭터(장식) + 기울어진 휴대폰 틀(시선추적 화면) (STYLE_GUIDE 8장)
// 캐릭터는 몸·반짝이 두 장을 같은 칸에 겹치고 몸만 흔든다(동작 줄이기 설정이면 멈춤, STYLE_GUIDE 7장)
import Image from "next/image";

import { TextLines } from "@/components/home/TextLines";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { SERVICE_SLIDE } from "@/content/home";

// 원본 비율(788:712)에 가까운 짝수 칸(모바일 192×176, 데스크톱 304×272, 낮은 화면 248×224·192×176) 안에 맞춘다
const CHARACTER_IMAGE_SIZES = "(min-width: 1024px) 304px, 192px";

export function ReadingCharacterArt() {
  const { character, phoneImage, bubbleLines } = SERVICE_SLIDE;

  // 첫 화면에 보이는 그림이라 미리 불러온다
  return (
    <div className="relative mx-auto h-72 w-80 lg:h-108 lg:w-120 screen-short:h-88 screen-short:w-104 screen-shorter:h-72 screen-shorter:w-88">
      <div className="absolute top-2 right-2 rotate-6 lg:top-0 lg:right-4">
        <PhoneFrame {...phoneImage} size="small" isAboveFold />
      </div>
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 h-44 w-48 lg:h-68 lg:w-76 screen-short:h-56 screen-short:w-62 screen-shorter:h-44 screen-shorter:w-48"
      >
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
      <p className="absolute top-0 left-12 rounded-xl bg-white px-4 py-3 text-label text-primary shadow-card lg:top-12 lg:left-24 lg:text-body lg:font-bold screen-short:top-6 screen-shorter:top-0">
        <TextLines lines={bubbleLines} />
        {/* 말풍선 꼬리 */}
        <span aria-hidden="true" className="absolute -bottom-1 left-6 size-3 rotate-45 bg-white" />
      </p>
    </div>
  );
}
