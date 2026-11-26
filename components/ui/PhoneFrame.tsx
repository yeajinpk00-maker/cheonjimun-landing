// 앱 캡처를 감싸는 휴대폰 틀 — 이미지가 아닌 CSS(radius-xl + 8px ink 테두리)로 그린다 (STYLE_GUIDE 8장)
import Image from "next/image";

import { cn } from "@/lib/utils/cn";

// 틀 폭: 모바일 240 / 태블릿 280 / 데스크톱 296. sizes도 같은 값으로 맞춰 필요한 크기의 이미지만 받는다
const PHONE_FRAME_IMAGE_SIZES = "(min-width: 1024px) 296px, (min-width: 768px) 280px, 240px";

type PhoneFrameProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  // 첫 화면에 보이는 이미지면 미리 불러온다
  isAboveFold?: boolean;
  className?: string;
};

export function PhoneFrame({ src, alt, width, height, isAboveFold = false, className }: PhoneFrameProps) {
  return (
    <div className={cn("w-60 overflow-hidden rounded-xl border-8 border-ink bg-ink md:w-70 lg:w-74", className)}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={PHONE_FRAME_IMAGE_SIZES}
        preload={isAboveFold}
        className="h-auto w-full"
      />
    </div>
  );
}
