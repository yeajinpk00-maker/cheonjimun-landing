// `/event` 첫 화면 배경 장식 — 흰 구름 4개와 아래 좌우 풀·덤불. 단색 토큰만 쓰고 그라데이션은 없다 (STYLE_GUIDE 2장 예외)
// 섹션 뒤(-z-10)에 띄워 레이아웃을 밀지 않고, 장식이라 통째로 aria-hidden
import { cn } from "@/lib/utils/cn";

// 구름은 모양이 같고 크기·위치만 다르다. 좁은 화면에서는 글자와 덜 겹치게 두 개만 보인다
const CLOUD_CLASS_NAMES = [
  "top-6 left-2 w-24 md:w-32",
  "top-16 right-4 w-28 md:w-40",
  "top-1/2 left-1/3 hidden w-20 lg:block",
  "top-8 right-1/3 hidden w-16 md:block",
] as const;

type ShapeProps = {
  className: string;
};

function CloudShape({ className }: ShapeProps) {
  return (
    <svg viewBox="0 0 120 56" className={cn("absolute h-auto fill-white", className)}>
      <path d="M22 54a18 18 0 0 1-2-36 24 24 0 0 1 44-8 18 18 0 0 1 30 8 18 18 0 0 1 4 36Z" />
    </svg>
  );
}

function BushShape({ className }: ShapeProps) {
  return (
    <svg viewBox="0 0 160 56" className={cn("absolute bottom-0 h-auto fill-success-soft", className)}>
      <path d="M0 56V36c10-14 28-16 40-6 8-16 32-20 46-4 12-12 34-12 44 2 10-6 24-4 30 6v22Z" />
    </svg>
  );
}

export function EventHeroDecoration() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {CLOUD_CLASS_NAMES.map((className) => (
        <CloudShape key={className} className={className} />
      ))}
      <BushShape className="left-0 w-40 md:w-64" />
      {/* 오른쪽 덤불은 좌우를 뒤집어 왼쪽과 다른 모양으로 보이게 한다 */}
      <BushShape className="right-0 w-48 -scale-x-100 md:w-80" />
    </div>
  );
}
