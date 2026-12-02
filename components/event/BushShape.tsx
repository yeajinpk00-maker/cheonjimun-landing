// 낮은 풀·덤불 장식 — `/event` 첫 화면과 신청 화면이 같은 모양을 쓴다. 단색 success-soft, 그라데이션 없음 (STYLE_GUIDE 2장 예외)
import { cn } from "@/lib/utils/cn";

// 덤불 윗선(바닥·양옆을 뺀 곡선). 윤곽선은 이 선에만 그려 바닥·옆에 선이 생기지 않게 한다
const BUSH_TOP_PATH = "M0 36c10-14 28-16 40-6 8-16 32-20 46-4 12-12 34-12 44 2 10-6 24-4 30 6";

type BushShapeProps = {
  className: string;
  // 연보라 배경 위에서는 success-soft가 배경과 밝기가 비슷해, 윗선에 2px success 40% 윤곽을 더한다
  hasOutline?: boolean;
};

/** 바닥에 붙는 덤불 하나. 위치·폭은 className으로 정하고, 좌우를 뒤집으면(-scale-x-100) 다른 모양처럼 보인다 */
export function BushShape({ className, hasOutline = false }: BushShapeProps) {
  return (
    <svg viewBox="0 0 160 56" className={cn("absolute bottom-0 h-auto overflow-visible fill-success-soft", className)}>
      <path d={`${BUSH_TOP_PATH}v22H0Z`} />
      {hasOutline && (
        // non-scaling-stroke: 덤불 폭과 상관없이 선 굵기가 정확히 2px
        <path
          d={BUSH_TOP_PATH}
          fill="none"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          className="stroke-success/40"
        />
      )}
    </svg>
  );
}
