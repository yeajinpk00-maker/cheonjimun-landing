// `/event` 신청 화면 왼쪽 칸 맨 아래 장식 — 책 더미 위에서 망원경을 든 캐릭터 + 아래 풀 (STYLE_GUIDE 8장, 2장 예외)
// 1024 미만은 폼이 우선이라 숨긴다. 신청을 마치면 완료 카드에 캐릭터가 있어 마스코트만 숨기고 풀은 둔다
// 두 레이어를 같은 칸에 겹치고 몸만 앉은 자리를 기준으로 세로로 늘였다 줄여 숨 쉬듯 움직인다 (STYLE_GUIDE 7장)
import Image from "next/image";

import { BushShape } from "@/components/event/BushShape";
import { APPLY_MASCOT_IMAGES } from "@/content/event";

// 캔버스 비율(718:864)에 맞춘 짝수 칸 240×288
const MASCOT_IMAGE_SIZES = "240px";

export function ApplyMascot() {
  const { body, books } = APPLY_MASCOT_IMAGES;

  return (
    <div aria-hidden="true" className="relative hidden h-76 lg:block">
      <BushShape hasOutline className="left-0 w-80" />
      <div className="absolute bottom-2 left-10 h-72 w-60 apply-success:hidden">
        <Image
          src={books.src}
          alt={books.alt}
          width={books.width}
          height={books.height}
          sizes={MASCOT_IMAGE_SIZES}
          className="absolute inset-0 size-full object-contain"
        />
        {/* 몸이 책 위 레이어 — 앉은 자리 아래는 늘어나지 않아 책과 맞닿은 경계가 그대로다 */}
        <Image
          src={body.src}
          alt={body.alt}
          width={body.width}
          height={body.height}
          sizes={MASCOT_IMAGE_SIZES}
          className="absolute inset-0 size-full origin-telescope-seat object-contain motion-safe:animate-telescope-stretch"
        />
      </div>
    </div>
  );
}
