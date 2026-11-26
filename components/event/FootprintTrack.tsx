// 7일 발자국 7칸 — 진행 데이터가 없는 소개용이라 모두 미완료 스타일로 그린다 (STYLE_GUIDE 6장)
// 원 7개는 장식이라 role="img" 하나의 이름으로만 읽히게 하고, 숫자는 스크린리더에서 숨긴다
import { FOOTPRINT_DAY_COUNT, FOOTPRINT_TRACK_LABEL } from "@/content/event";

const FOOTPRINT_DAYS = Array.from({ length: FOOTPRINT_DAY_COUNT }, (_, index) => index + 1);

export function FootprintTrack() {
  return (
    // gap은 원 사이 최소 간격(8/12), 남는 폭은 justify-between으로 고르게 나눈다
    <div role="img" aria-label={FOOTPRINT_TRACK_LABEL} className="flex justify-between gap-2 md:gap-3">
      {FOOTPRINT_DAYS.map((day) => (
        <span
          key={day}
          aria-hidden="true"
          className="flex size-9 items-center justify-center rounded-full bg-primary-soft text-label text-primary md:size-12"
        >
          {day}
        </span>
      ))}
    </div>
  );
}
