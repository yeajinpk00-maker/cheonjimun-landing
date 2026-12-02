// 앱 캡처를 휴대폰 틀(PhoneShell)에 넣어 보여준다 (STYLE_GUIDE 8장)
import Image from "next/image";

import { PhoneShell } from "@/components/ui/PhoneShell";
import { cn } from "@/lib/utils/cn";

// cn()은 같은 속성의 클래스 충돌을 풀지 않으므로 폭은 className 덮어쓰기 대신 변형으로 고른다.
// sizes도 틀 폭과 같은 값으로 맞춰 필요한 크기의 이미지만 받는다
const PHONE_FRAME_SIZES = {
  // 모바일 240 / 태블릿 280 / 데스크톱 296
  default: {
    className: "w-60 md:w-70 lg:w-74",
    imageSizes: "(min-width: 1024px) 296px, (min-width: 768px) 280px, 240px",
  },
  // 한 화면에 글·띠와 함께 들어가야 하는 `/` 첫 화면용. 모바일 176 / 데스크톱 240 (낮은 화면 208·176)
  compact: {
    className: "w-44 lg:w-60 screen-short:w-52 screen-shorter:w-44",
    imageSizes: "(min-width: 1024px) 240px, 176px",
  },
} as const;

type PhoneFrameSize = keyof typeof PHONE_FRAME_SIZES;

type PhoneFrameProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  // 첫 화면에 보이는 이미지면 미리 불러온다
  isAboveFold?: boolean;
  size?: PhoneFrameSize;
  className?: string;
};

export function PhoneFrame({
  src,
  alt,
  width,
  height,
  isAboveFold = false,
  size = "default",
  className,
}: PhoneFrameProps) {
  return (
    <PhoneShell className={cn("overflow-hidden", PHONE_FRAME_SIZES[size].className, className)}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes={PHONE_FRAME_SIZES[size].imageSizes}
        preload={isAboveFold}
        className="h-auto w-full"
      />
    </PhoneShell>
  );
}
