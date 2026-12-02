// `/event` 신청 화면 왼쪽 칸 맨 아래 장식 — 책 읽는 캐릭터 + 뒤쪽 낮은 덤불 (STYLE_GUIDE 8장, 2장 예외)
// 1024 미만은 폼이 우선이고 첫 화면에 이미 캐릭터가 있어 숨긴다. 신청을 마치면 완료 카드에 캐릭터가 있어 캐릭터만 숨기고 덤불은 둔다
import Image from "next/image";

import { BushShape } from "@/components/event/BushShape";
import { EVENT_CHARACTER_IMAGE } from "@/content/event";

// 원본 비율(788:712)에 가까운 짝수 칸 160×144
const CHARACTER_IMAGE_SIZES = "160px";

export function ApplyMascot() {
  return (
    <div aria-hidden="true" className="relative hidden h-40 lg:block">
      <BushShape className="left-0 w-48" />
      <BushShape className="left-36 w-40 -scale-x-100" />
      <Image
        src={EVENT_CHARACTER_IMAGE.src}
        alt={EVENT_CHARACTER_IMAGE.alt}
        width={EVENT_CHARACTER_IMAGE.width}
        height={EVENT_CHARACTER_IMAGE.height}
        sizes={CHARACTER_IMAGE_SIZES}
        className="absolute bottom-2 left-12 h-36 w-40 object-contain apply-success:hidden"
      />
    </div>
  );
}
