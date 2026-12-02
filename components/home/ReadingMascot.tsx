// 첫 화면 1장 책 읽는 캐릭터(장식) — 몸·반짝이 두 장을 같은 칸에 겹치고 몸만 흔든다(동작 줄이기 설정이면 멈춤, STYLE_GUIDE 7장)
// 칸 크기·위치는 쓰는 곳에서 정한다(1280 이상 휴대폰 왼쪽, 1024 미만 휴대폰 왼쪽 아래)
import Image from "next/image";

import { SERVICE_SLIDE } from "@/content/home";

type ReadingMascotProps = {
  className: string;
  // 칸 폭과 같은 이미지 크기 힌트
  sizes: string;
};

export function ReadingMascot({ className, sizes }: ReadingMascotProps) {
  const { character } = SERVICE_SLIDE;

  return (
    <div aria-hidden="true" className={className}>
      {/* 앉은 자리(아래 가운데)를 축으로 흔든다. 반짝이는 위에 겹쳐 두고 움직이지 않는다 */}
      <Image
        src={character.body.src}
        alt={character.body.alt}
        width={character.body.width}
        height={character.body.height}
        sizes={sizes}
        preload
        className="absolute inset-0 size-full origin-bottom object-contain motion-safe:animate-mascot-sway"
      />
      <Image
        src={character.sparkles.src}
        alt={character.sparkles.alt}
        width={character.sparkles.width}
        height={character.sparkles.height}
        sizes={sizes}
        preload
        className="absolute inset-0 size-full object-contain"
      />
    </div>
  );
}
