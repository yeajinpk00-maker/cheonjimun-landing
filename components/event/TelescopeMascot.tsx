// 망원경 캐릭터 두 레이어(책 더미 + 몸) — 같은 칸에 겹치고 몸만 앉은 자리를 기준으로 세로로 늘였다 줄여 숨 쉬듯 움직인다 (STYLE_GUIDE 7·8장)
// 칸 크기·위치·반전은 className으로 받는다. 반전(-scale-x-100)은 이 칸에, 늘림은 안쪽 몸 레이어에 걸려 transform이 겹치지 않는다
import Image from "next/image";

import { APPLY_MASCOT_IMAGES } from "@/content/event";

type TelescopeMascotProps = {
  className: string;
  // next/image sizes — 칸 폭
  sizes: string;
};

export function TelescopeMascot({ className, sizes }: TelescopeMascotProps) {
  const { body, books } = APPLY_MASCOT_IMAGES;

  return (
    <div className={className}>
      <Image
        src={books.src}
        alt={books.alt}
        width={books.width}
        height={books.height}
        sizes={sizes}
        className="absolute inset-0 size-full object-contain"
      />
      {/* 몸이 책 위 레이어 — 앉은 자리 아래는 늘어나지 않아 책과 맞닿은 경계가 그대로다 */}
      <Image
        src={body.src}
        alt={body.alt}
        width={body.width}
        height={body.height}
        sizes={sizes}
        className="absolute inset-0 size-full origin-telescope-seat object-contain motion-safe:animate-telescope-stretch"
      />
    </div>
  );
}
