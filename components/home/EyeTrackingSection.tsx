// `/` 화면 3 — 시선추적은 이렇게 동작해요. 3단계 흐름(앱 캡처) + "리포트에서 확인할 수 있어요" 박스 3개 (SPEC 5-1)
import Image from "next/image";

import { FlowArrow } from "@/components/home/FlowArrow";
import { HOME_ICONS } from "@/components/home/home-icons";
import { HomeScreen, SCREEN_STACK_CLASS_NAME } from "@/components/home/HomeScreen";
import { ScreenHeading } from "@/components/home/ScreenHeading";
import { SwipeCardList } from "@/components/home/SwipeCardList";
import { EYE_TRACKING, EYE_TRACKING_SECTION_ID } from "@/content/home";
import { cn } from "@/lib/utils/cn";

const EYE_TRACKING_TITLE_ID = "home-eye-tracking-title";

// 모바일은 한 줄에 하나(화면 폭), 768부터 세 칸으로 나뉜다
const STEP_IMAGE_SIZES = "(min-width: 768px) 33vw, 100vw";

// 캡처(5:4)는 자르지 않고 전체를 보여준다. 기본은 카드 폭에 맞추고, 낮은 화면에서는 남는 세로 공간에 맞춘 높이로
// 줄이되 카드 폭을 넘지 않게 한다 (높이 값은 1440×900·1366×768·1536×730·1024×640 측정으로 정함, STYLE_GUIDE 4장)
const STEP_IMAGE_CLASS_NAME = cn(
  "mx-auto h-auto w-full max-w-full rounded-lg bg-surface object-contain",
  "screen-short:h-52 screen-short:w-auto screen-shorter:h-56 screen-shorter:w-auto screen-shortest:h-42",
);

export function EyeTrackingSection() {
  return (
    <HomeScreen id={EYE_TRACKING_SECTION_ID} titleId={EYE_TRACKING_TITLE_ID} tone="surface">
      <div className={SCREEN_STACK_CLASS_NAME}>
        <ScreenHeading
          titleId={EYE_TRACKING_TITLE_ID}
          tag={EYE_TRACKING.tag}
          titleLines={EYE_TRACKING.titleLines}
          description={EYE_TRACKING.description}
          tone="surface"
        />
        {/* 768 미만은 기능 카드처럼 옆으로 넘기고(단계 사이 화살표 숨김), 768 이상은 세 카드를 같은 폭(flex-1 + basis-0)으로 나누고
            화살표는 카드 사이 40 간격 가운데에 띄워 카드 폭에 영향을 주지 않는다. md:shrink는 넘김용 shrink-0을 되돌린다 */}
        <SwipeCardList
          isOrdered
          listLabel={EYE_TRACKING.stepListLabel}
          layoutClassName="md:gap-10"
          itemClassName="relative flex md:flex-1 md:shrink md:basis-0"
          cards={EYE_TRACKING.steps.map((step, index) => ({
            id: step.id,
            dotLabel: EYE_TRACKING.getStepDotLabel(index + 1),
            content: (
              <>
                {index > 0 && (
                  <span className="absolute top-1/2 -left-8 hidden -translate-y-1/2 md:block">
                    <FlowArrow />
                  </span>
                )}
                <div className="flex w-full flex-col gap-3 rounded-xl bg-white p-4 shadow-card screen-shorter:gap-2 screen-shorter:p-3">
                  <Image
                    src={step.image.src}
                    alt={step.image.alt}
                    width={step.image.width}
                    height={step.image.height}
                    sizes={STEP_IMAGE_SIZES}
                    className={STEP_IMAGE_CLASS_NAME}
                  />
                  <h3 className="flex items-center justify-center gap-2 text-title-2 text-ink">
                    {/* 순서는 목록(ol)이 전달하므로 번호 원은 장식 */}
                    <span
                      aria-hidden="true"
                      className="flex size-8 items-center justify-center rounded-full bg-primary text-label text-white"
                    >
                      {step.number}
                    </span>
                    {step.title}
                  </h3>
                  {step.caption && <p className="text-center text-caption text-ink-sub">{step.caption}</p>}
                </div>
              </>
            ),
          }))}
        />
        <div className="flex flex-col gap-4 screen-shorter:gap-2">
          <h3 className="text-center text-title-2 text-ink">{EYE_TRACKING.reportTitle}</h3>
          <ul className="grid gap-3 md:grid-cols-3 lg:gap-4">
            {EYE_TRACKING.reportItems.map((item) => {
              const Icon = HOME_ICONS[item.icon];
              return (
                <li
                  key={item.id}
                  className="flex flex-col items-center gap-1 rounded-lg bg-primary-soft p-4 text-center screen-shorter:p-3"
                >
                  <h4 className="flex items-center gap-2 text-body font-bold text-primary">
                    <Icon className="size-5 shrink-0" />
                    {item.title}
                  </h4>
                  <p className="text-caption text-ink">{item.description}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </HomeScreen>
  );
}
