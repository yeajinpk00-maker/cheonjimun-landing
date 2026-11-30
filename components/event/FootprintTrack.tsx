// 7일 발자국 7칸 — 진행 데이터가 없는 소개용이라 모두 미완료 스타일로 그린다 (STYLE_GUIDE 6장)
// 원 7개는 장식이라 role="img" 하나의 이름으로만 읽히게 하고, 숫자·선물 표시는 스크린리더에서 숨긴다
import { GiftIcon } from "@/components/event/reward-icons";
import { FOOTPRINT_DAY_COUNT, FOOTPRINT_TRACK_LABEL } from "@/content/event";

const FOOTPRINT_DAYS = Array.from({ length: FOOTPRINT_DAY_COUNT }, (_, index) => index + 1);

type FootprintTrackProps = {
  // 선물 표시를 붙일 칸 (보상이 있는 날)
  rewardDays?: readonly number[];
};

export function FootprintTrack({ rewardDays = [] }: FootprintTrackProps) {
  return (
    // gap은 원 사이 최소 간격(8/12), 남는 폭은 justify-between으로 고르게 나눈다
    <div role="img" aria-label={FOOTPRINT_TRACK_LABEL} className="flex justify-between gap-2 md:gap-3">
      {FOOTPRINT_DAYS.map((day) => (
        <span
          key={day}
          aria-hidden="true"
          className="relative flex size-9 items-center justify-center rounded-full bg-primary-soft text-label text-primary md:size-12"
        >
          {day}
          {/* 원 오른쪽 위에 걸쳐 두어 원 크기·간격(STYLE_GUIDE 6장)은 그대로 둔다 */}
          {rewardDays.includes(day) && (
            <span className="absolute -top-1 -right-1 flex size-5 items-center justify-center rounded-full bg-primary text-white">
              <GiftIcon className="size-3" />
            </span>
          )}
        </span>
      ))}
    </div>
  );
}
