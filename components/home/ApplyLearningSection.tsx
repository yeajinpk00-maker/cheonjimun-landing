// `/` 화면 4 — 왜 천지문으로 학습할까요? 적용 흐름 카드 + 안내, "읽는 습관도 차곡차곡" 습관 3개 (SPEC 5-1)
import Image from "next/image";

import { ApplyFlowCard } from "@/components/home/ApplyFlowCard";
import { HighlightedLines } from "@/components/home/HighlightedLines";
import { HOME_ICONS, InfoIcon } from "@/components/home/home-icons";
import { HomeScreen, SCREEN_STACK_CLASS_NAME } from "@/components/home/HomeScreen";
import { ScreenHeading } from "@/components/home/ScreenHeading";
import { APPLY_LEARNING } from "@/content/home";
import { cn } from "@/lib/utils/cn";

const APPLY_LEARNING_TITLE_ID = "home-apply-learning-title";

export function ApplyLearningSection() {
  const { character } = APPLY_LEARNING;

  return (
    <HomeScreen titleId={APPLY_LEARNING_TITLE_ID} tone="soft">
      <div className={cn(SCREEN_STACK_CLASS_NAME, "items-center")}>
        <ScreenHeading
          titleId={APPLY_LEARNING_TITLE_ID}
          tag={APPLY_LEARNING.tag}
          titleLines={APPLY_LEARNING.titleLines}
          description={APPLY_LEARNING.description}
          tone="soft"
        />
        <div className="flex w-full flex-col items-center gap-4 screen-shorter:gap-3">
          {/* 데스크톱은 캐릭터(장식) | 카드 | 같은 폭의 빈칸으로 카드를 가운데에 둔다 */}
          <div className="flex w-full items-center justify-center gap-8">
            <Image
              src={character.src}
              alt={character.alt}
              width={character.width}
              height={character.height}
              sizes="144px"
              className="hidden h-32 w-36 object-contain lg:block"
            />
            <ApplyFlowCard />
            <span aria-hidden="true" className="hidden w-36 shrink-0 lg:block" />
          </div>
          <p className="flex items-center gap-2 text-caption text-ink">
            <InfoIcon className="size-4 shrink-0" />
            {APPLY_LEARNING.notice}
          </p>
        </div>
        <div className="flex w-full flex-col gap-6 screen-shorter:gap-4">
          <h3 className="text-center text-title-2 text-ink">
            {/* 1024 미만은 강조 부분("읽는 습관도 차곡차곡")을 다음 줄로 내리고 한 단계 크게 */}
            <HighlightedLines
              lines={APPLY_LEARNING.habitTitleLines}
              highlightClassName="text-primary max-lg:block max-lg:text-title-1"
            />
          </h3>
          {/* 768 미만은 세 줄을 가장 긴 줄 폭의 블록 하나로 묶어 화면 가운데에 둔다 — 아이콘 세 개는 같은 x, 글은 왼쪽 정렬 */}
          <ul className="mx-auto grid w-fit gap-4 md:mx-0 md:w-auto md:grid-cols-3">
            {APPLY_LEARNING.habits.map((habit) => {
              const Icon = HOME_ICONS[habit.icon];
              return (
                <li key={habit.id} className="flex items-center gap-4">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-white text-primary">
                    <Icon className="size-7" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h4 className="text-body font-bold text-ink">{habit.title}</h4>
                    <p className="text-caption text-ink">{habit.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </HomeScreen>
  );
}
