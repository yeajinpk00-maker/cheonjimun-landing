// 학습 기록 7칸 트랙 — 숫자 원을 가로선으로 잇고, 예시 진행 상태(완료·오늘·예정)와 보상 칸을 표시한다 (STYLE_GUIDE 6장)
// 원 7개는 장식이라 role="img" 하나의 이름으로만 읽히게 하고, 숫자·배지·말풍선은 스크린리더에서 숨긴다
// 배지 자리는 7칸 모두 같은 규칙: 오른쪽 위 = 완료 체크, 오른쪽 아래 = 보상 선물 (3일차처럼 둘 다 있어도 겹치지 않는다)
// small(연습 섹션 카드 안)은 "오늘" 말풍선·배지 없이 완료 칸만 보여주는 축소판이다 (원이 작아 배지가 숫자를 가린다)
import { Fragment } from "react";

import { CheckIcon, GiftIcon } from "@/components/event/reward-icons";
import {
  FOOTPRINT_DAY_COUNT,
  FOOTPRINT_EXAMPLE,
  FOOTPRINT_SMALL_TRACK_LABEL,
  FOOTPRINT_TRACK_LABEL,
} from "@/content/event";
import { cn } from "@/lib/utils/cn";

const FOOTPRINT_DAYS = Array.from({ length: FOOTPRINT_DAY_COUNT }, (_, index) => index + 1);

type DayState = "completed" | "today" | "upcoming";

// cn()은 같은 속성의 클래스 충돌을 풀지 않으므로 크기별 차이는 변형으로 고른다
const TRACK_SIZES = {
  default: {
    label: FOOTPRINT_TRACK_LABEL,
    // 위 여백은 "오늘" 말풍선 자리. 원은 모바일 32 / 768부터 48
    trackClassName: "pt-10",
    circleClassName: "size-8 text-label md:size-12",
    hasToday: true,
    hasBadges: true,
    // 예정 칸 숫자(ink-sub)는 연보라 원 위 4.25:1이지만, 트랙 전체가 하나의 이름으로 읽히는 장식이라 예외로 둔다 (STYLE_GUIDE 6장)
    upcomingClassName: "bg-primary-soft text-ink-sub",
  },
  small: {
    label: FOOTPRINT_SMALL_TRACK_LABEL,
    // 원은 모바일 24 / 768부터 32
    trackClassName: "",
    circleClassName: "size-6 text-caption md:size-8",
    hasToday: false,
    hasBadges: false,
    // 연보라 카드 위라 예정 칸은 흰 원으로 구분한다
    upcomingClassName: "bg-white text-ink-sub",
  },
} as const;

type TrackSize = keyof typeof TRACK_SIZES;

const DAY_STATE_CLASS_NAMES: Record<Exclude<DayState, "upcoming">, string> = {
  completed: "bg-primary text-white",
  today: "border-2 border-primary bg-white text-primary",
};

// 원과 같은 색이 맞닿아도 경계가 보이도록 배지 둘레에 흰 테를 두른다.
// 모바일은 원(32)이 작아 배지(16)를 원 밖으로 더 빼서 숫자를 가리지 않게 한다
const BADGE_CLASS_NAME =
  "absolute -right-2 flex size-4 items-center justify-center rounded-full ring-2 ring-white md:-right-1 md:size-5";

const BADGE_ICON_CLASS_NAME = "size-2.5 md:size-3";

function getDayState(day: number, hasToday: boolean): DayState {
  if (day <= FOOTPRINT_EXAMPLE.completedDayCount) {
    return "completed";
  }
  return hasToday && day === FOOTPRINT_EXAMPLE.todayDay ? "today" : "upcoming";
}

type FootprintTrackProps = {
  // 선물 표시를 붙일 칸 (보상이 있는 날). small에서는 그리지 않는다
  rewardDays?: readonly number[];
  size?: TrackSize;
};

export function FootprintTrack({ rewardDays = [], size = "default" }: FootprintTrackProps) {
  const trackSize = TRACK_SIZES[size];
  // 진행한 선은 "오늘"이 있으면 오늘 칸까지, 없으면 마지막 완료 칸까지
  const progressEndDay = trackSize.hasToday ? FOOTPRINT_EXAMPLE.todayDay : FOOTPRINT_EXAMPLE.completedDayCount;

  return (
    // 선은 남는 폭을 고르게 나눠 갖는다(최소 8)
    <div role="img" aria-label={trackSize.label} className={cn("flex items-center", trackSize.trackClassName)}>
      {FOOTPRINT_DAYS.map((day) => {
        const state = getDayState(day, trackSize.hasToday);
        return (
          <Fragment key={day}>
            {/* 앞 칸과 잇는 선 — 진행한 구간은 primary, 그 뒤는 연한 선 */}
            {day > 1 && (
              <span
                aria-hidden="true"
                className={cn("h-0.5 min-w-2 flex-1", day <= progressEndDay ? "bg-primary" : "bg-ink-sub/30")}
              />
            )}
            <span
              aria-hidden="true"
              className={cn(
                "relative flex shrink-0 items-center justify-center rounded-full",
                trackSize.circleClassName,
                state === "upcoming" ? trackSize.upcomingClassName : DAY_STATE_CLASS_NAMES[state],
              )}
            >
              {day}
              {trackSize.hasBadges && state === "completed" && (
                <span className={cn(BADGE_CLASS_NAME, "-top-1 bg-white text-primary")}>
                  <CheckIcon className={BADGE_ICON_CLASS_NAME} />
                </span>
              )}
              {trackSize.hasBadges && rewardDays.includes(day) && (
                <span className={cn(BADGE_CLASS_NAME, "-bottom-1 bg-primary text-white")}>
                  <GiftIcon className={BADGE_ICON_CLASS_NAME} />
                </span>
              )}
              {state === "today" && (
                <span className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-caption whitespace-nowrap text-white">
                  {FOOTPRINT_EXAMPLE.todayLabel}
                  {/* 말풍선 꼬리 — 아래(오늘 칸)를 가리킨다 */}
                  <span className="absolute top-full left-1/2 -mt-1 size-2 -translate-x-1/2 rotate-45 bg-primary" />
                </span>
              )}
            </span>
          </Fragment>
        );
      })}
    </div>
  );
}
