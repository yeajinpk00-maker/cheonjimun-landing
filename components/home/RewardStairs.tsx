// `/` 첫 화면 2장 — 1~7일 원이 왼쪽 아래에서 오른쪽 위로 올라가는 보상 계단 + 응원 마스코트 (SPEC 5-1, STYLE_GUIDE 6장)
// 통째로 role="img" + 한 문장 이름으로 읽히고, 원·점선·선물 배지·글자는 그림의 일부다
import { GiftIcon } from "@/components/event/reward-icons";
import { CheerMascot } from "@/components/home/CheerMascot";
import { CHALLENGE_SLIDE } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 크기는 1280 미만(원 28) / 이상(원 36) 두 단계. 슬라이드 글 칸이 좁아(1440에서 약 444) 360 폭(약 320)과 함께 맞췄다
// 날마다 한 단 높인다 — 16 / 20씩. 원 7개(FOOTPRINT_DAY_COUNT)와 개수가 같다
const STEP_OFFSET_CLASS_NAMES = [
  "mb-0",
  "mb-4 xl:mb-5",
  "mb-8 xl:mb-10",
  "mb-12 xl:mb-15",
  "mb-16 xl:mb-20",
  "mb-20 xl:mb-25",
  "mb-24 xl:mb-30",
] as const;

// 이 원 가운데 → 다음 원 가운데. 폭 = 원 + 간격(28+6 / 36+8), 높이 = 한 단
const CONNECTOR_CLASS_NAME = "absolute bottom-1/2 left-1/2 h-4 w-8.5 xl:h-5 xl:w-11";

export function RewardStairs() {
  const { label, steps } = CHALLENGE_SLIDE.stairs;

  return (
    <div role="img" aria-label={label} className="mx-auto flex w-fit items-end gap-2 xl:gap-3">
      <CheerMascot className="h-15 w-14 shrink-0 xl:h-26 xl:w-24" />
      {/* 오른쪽 여백 — 마지막 원 아래 글자가 원보다 넓어 오른쪽으로 나가는 자리(글자가 14가 되는 1024~1279가 가장 넓다) */}
      <ol className="flex items-end gap-1.5 pr-6 lg:pr-8 xl:gap-2 xl:pr-6">
        {steps.map((step, index) => {
          const isRewardDay = step.rewardCaption !== undefined;
          const isLastStep = index === steps.length - 1;
          return (
            <li key={step.day} className={cn("relative", STEP_OFFSET_CLASS_NAMES[index])}>
              {!isLastStep && (
                // 좌표를 칸 크기(%)로 써서 늘리지 않으므로 점 간격이 화면 폭과 상관없이 같다
                <svg aria-hidden="true" className={cn(CONNECTOR_CLASS_NAME, "overflow-visible")}>
                  <line
                    x1="0"
                    y1="100%"
                    x2="100%"
                    y2="0"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray="0 6"
                    className="stroke-primary/40"
                  />
                </svg>
              )}
              <span
                className={cn(
                  "relative flex size-7 items-center justify-center rounded-full text-caption font-bold xl:size-9",
                  // 슬라이드 배경이 primary-soft라 연한 원은 흰 바탕으로 구분한다
                  isRewardDay ? "bg-primary text-white" : "bg-white text-primary",
                )}
              >
                {step.day}
                {isRewardDay && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-white text-primary shadow-card xl:size-5"
                  >
                    <GiftIcon className="size-2.5 xl:size-3" />
                  </span>
                )}
              </span>
              {/* 원 왼쪽 끝에서 오른쪽으로 쓴다 — 오른쪽 이웃 원은 한 단 위라 겹치지 않는다 */}
              {isRewardDay && (
                <span className="absolute top-full left-0 mt-1 text-caption whitespace-nowrap text-ink">
                  {step.rewardCaption}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
