// `/` 화면 2 — 천지문은 이렇게 도와드려요. 기능 카드 3개(각각 미니 화면) + "학습 화면 예시" 표기 (SPEC 5-1)
import type { ComponentType } from "react";

import { FeatureCard } from "@/components/home/FeatureCard";
import { MonitorIcon } from "@/components/home/home-icons";
import { HomeScreen, SCREEN_STACK_CLASS_NAME } from "@/components/home/HomeScreen";
import { ExplanationMini } from "@/components/home/mini/ExplanationMini";
import { PracticeMini } from "@/components/home/mini/PracticeMini";
import { ReadingRecordMini } from "@/components/home/mini/ReadingRecordMini";
import { ScreenHeading } from "@/components/home/ScreenHeading";
import { SwipeCardList } from "@/components/home/SwipeCardList";
import { FEATURES, FEATURES_SECTION_ID, type FeatureId } from "@/content/home";

const FEATURES_TITLE_ID = "home-features-title";

/** 카드 id → 그 카드에 그릴 미니 화면 */
const MINI_SCREENS = {
  practice: PracticeMini,
  explanation: ExplanationMini,
  record: ReadingRecordMini,
} as const satisfies Record<FeatureId, ComponentType>;

export function FeaturesSection() {
  return (
    <HomeScreen id={FEATURES_SECTION_ID} titleId={FEATURES_TITLE_ID} tone="white">
      <div className={SCREEN_STACK_CLASS_NAME}>
        <ScreenHeading titleId={FEATURES_TITLE_ID} tag={FEATURES.tag} titleLines={FEATURES.titleLines} tone="white" />
        <SwipeCardList
          listLabel={FEATURES.listLabel}
          layoutClassName="md:grid md:grid-cols-3 md:gap-4 lg:gap-6"
          cards={FEATURES.cards.map((card, index) => {
            const MiniScreen = MINI_SCREENS[card.id];
            return {
              id: card.id,
              dotLabel: FEATURES.getCardDotLabel(index + 1),
              content: (
                <FeatureCard card={card}>
                  <MiniScreen />
                </FeatureCard>
              ),
            };
          })}
        />
        <p className="flex items-center justify-center gap-2 text-caption text-ink-sub">
          <MonitorIcon className="size-4" />
          {FEATURES.caption}
        </p>
      </div>
    </HomeScreen>
  );
}
