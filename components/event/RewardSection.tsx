// `/event` 보상과 놓친 날 — 보상 카드에는 예시임을 알리는 pill을 항상 붙인다. 768부터 2열
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TitledCard } from "@/components/ui/TitledCard";
import { REWARD } from "@/content/event";

const REWARD_TITLE_ID = "reward-title";

export function RewardSection() {
  return (
    <Section titleId={REWARD_TITLE_ID}>
      <SectionHeading label={REWARD.label} title={REWARD.title} titleId={REWARD_TITLE_ID} />
      <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-2 lg:gap-5">
        <li>
          <Card className="flex h-full flex-col items-start gap-2">
            <Pill>{REWARD.reward.exampleLabel}</Pill>
            <h3 className="text-title-2 text-ink">{REWARD.reward.title}</h3>
          </Card>
        </li>
        <li>
          <TitledCard title={REWARD.missedDay.title} description={REWARD.missedDay.description} />
        </li>
      </ul>
    </Section>
  );
}
