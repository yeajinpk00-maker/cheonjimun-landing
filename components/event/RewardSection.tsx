// `/event` 보상 — 위: "학습 기록 예시" pill + 진행 상태·선물 칸이 표시된 7칸 트랙, 아래: 보상 단계 목록(데스크톱 3열)
import { FootprintTrack } from "@/components/event/FootprintTrack";
import { RewardMilestoneItem } from "@/components/event/RewardMilestoneItem";
import { Pill } from "@/components/ui/Pill";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { REWARD, REWARD_MILESTONES } from "@/content/event";

const REWARD_TITLE_ID = "reward-title";
const REWARD_DAYS = REWARD_MILESTONES.map((milestone) => milestone.day);

export function RewardSection() {
  return (
    <Section spacing="screen" titleId={REWARD_TITLE_ID}>
      <SectionHeading label={REWARD.label} title={REWARD.title} titleId={REWARD_TITLE_ID} />
      <div className="mt-8 flex flex-col gap-8 md:mt-10">
        <div className="flex flex-col items-start gap-4">
          <Pill>{REWARD.exampleLabel}</Pill>
          <div className="w-full">
            <FootprintTrack rewardDays={REWARD_DAYS} />
          </div>
        </div>
        <ul className="grid gap-3 lg:grid-cols-3 lg:gap-5">
          {REWARD_MILESTONES.map((milestone) => (
            <li key={milestone.id}>
              <RewardMilestoneItem milestone={milestone} />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
