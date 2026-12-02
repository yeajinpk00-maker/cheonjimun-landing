// 낮은 풀·덤불 장식 — `/event` 첫 화면과 신청 화면이 같은 모양을 쓴다. 단색 success-soft, 그라데이션 없음 (STYLE_GUIDE 2장 예외)
import { cn } from "@/lib/utils/cn";

type BushShapeProps = {
  className: string;
};

/** 바닥에 붙는 덤불 하나. 위치·폭은 className으로 정하고, 좌우를 뒤집으면(-scale-x-100) 다른 모양처럼 보인다 */
export function BushShape({ className }: BushShapeProps) {
  return (
    <svg viewBox="0 0 160 56" className={cn("absolute bottom-0 h-auto fill-success-soft", className)}>
      <path d="M0 56V36c10-14 28-16 40-6 8-16 32-20 46-4 12-12 34-12 44 2 10-6 24-4 30 6v22Z" />
    </svg>
  );
}
