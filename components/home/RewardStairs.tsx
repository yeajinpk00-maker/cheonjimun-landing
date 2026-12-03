// `/` 첫 화면 2장 — 1~7일 원이 왼쪽 아래에서 오른쪽 위로 올라가는 보상 계단 + 응원 마스코트 (SPEC 5-1, STYLE_GUIDE 6장)
// 통째로 role="img" + 한 문장 이름으로 읽히고, 원·점선·선물 배지·글자는 그림의 일부다
import { GiftIcon, REWARD_ICONS } from "@/components/event/reward-icons";
import { CheerMascot } from "@/components/home/CheerMascot";
import { CHALLENGE_SLIDE } from "@/content/home";
import { cn } from "@/lib/utils/cn";

// 크기는 원 32 / 1024 이상 44 / 1280 이상 52 세 단계로, 계단이 글 칸 폭(1440에서 약 436, 1024에서 약 388)을 거의 채운다
// 날마다 한 단 높인다 — 20 / 28 / 36씩. 원 7개(FOOTPRINT_DAY_COUNT)와 개수가 같다
const STEP_OFFSET_CLASS_NAMES = [
  "mb-0",
  "mb-5 lg:mb-7 xl:mb-9",
  "mb-10 lg:mb-14 xl:mb-18",
  "mb-15 lg:mb-21 xl:mb-27",
  "mb-20 lg:mb-28 xl:mb-36",
  "mb-25 lg:mb-35 xl:mb-45",
  "mb-30 lg:mb-42 xl:mb-54",
] as const;

// 이 원 가운데 → 다음 원 가운데. 폭 = 원 + 간격 8, 높이 = 한 단
const CONNECTOR_CLASS_NAME = "absolute bottom-1/2 left-1/2 h-5 w-10 lg:h-7 lg:w-13 xl:h-9 xl:w-15";

export function RewardStairs() {
  const { label, steps } = CHALLENGE_SLIDE.stairs;

  return (
    // 마스코트는 계단 왼쪽 위 빈 삼각형(1~3번 원 위)에 둔다 — 옆에 두면 원을 키울 폭이 없다.
    // 위 여백(pt) = 마스코트 높이 − 3번 원 선물 배지 위 끝까지 높이라, 마스코트가 원·배지에 닿지 않는다
    // 768 미만도 원래 크기 — 버튼 줄이 장 맨 아래로 가고 데모 안내를 숨겨 생긴 높이로 80%에서 키웠다(약 272×180, 360 장 폭 312 안)
    <div role="img" aria-label={label} className="relative mx-auto w-fit pt-7 max-lg:mt-auto lg:pt-14">
      <CheerMascot className="absolute top-0 left-0 h-25 w-23 lg:h-40 lg:w-36 xl:h-48 xl:w-44" />
      <ol className="flex items-end gap-2">
        {steps.map((step, index) => {
          const { reward } = step;
          const isRewardDay = reward !== undefined;
          const RewardIcon = reward && REWARD_ICONS[reward.icon];
          const isLastStep = index === steps.length - 1;
          return (
            <li key={step.day} className={cn("relative", STEP_OFFSET_CLASS_NAMES[index])}>
              {!isLastStep && (
                // 좌표를 칸 크기(%)로 써서 늘리지 않으므로 점선 간격이 화면 폭과 상관없이 같다. 원 사이 짧은 구간이라 짧은 선(4·4)으로 잘 보이게
                <svg aria-hidden="true" className={cn(CONNECTOR_CLASS_NAME, "overflow-visible")}>
                  <line
                    x1="0"
                    y1="100%"
                    x2="100%"
                    y2="0"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                    className="stroke-primary/70"
                  />
                </svg>
              )}
              <span
                className={cn(
                  "relative flex size-8 items-center justify-center rounded-full text-body font-bold lg:size-11 xl:size-13",
                  // 슬라이드 배경이 primary-soft라 연한 원은 흰 바탕으로 구분한다
                  isRewardDay ? "bg-primary text-white" : "bg-white text-primary",
                )}
              >
                {step.dayLabel}
                {isRewardDay && (
                  <span
                    aria-hidden="true"
                    className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-white text-primary shadow-card lg:size-5 xl:size-6"
                  >
                    <GiftIcon className="size-2.5 lg:size-3 xl:size-3.5" />
                  </span>
                )}
              </span>
              {/* 원 바로 아래 가운데에 [아래 띠와 같은 보상 아이콘 + "획득!"]. 왼쪽 아래 이웃 원은 한 단 아래·간격 8 바깥이라
                  원보다 조금 넓은 묶음도 닿지 않는다(겹침은 측정으로 확인) */}
              {reward && RewardIcon && (
                <span className="absolute top-full left-1/2 mt-1 flex -translate-x-1/2 items-center gap-0.5 text-caption font-bold whitespace-nowrap text-primary">
                  <RewardIcon className="size-4 shrink-0 lg:size-5" />
                  {reward.caption}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
